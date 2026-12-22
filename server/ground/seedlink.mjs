// A line to one public server of seismometer data (SeedLink 3): asks for a list of stations once, then listens. Every packet has a number; when the
// line has dropped, or the recorder was restarted, it asks each station for everything from the last number it knows, so nothing is missed.
// (Asking by time does not work: the servers look for the moment from the newest packet backwards and stop at the first late one.)
import net from 'node:net';
import { record } from './mseed.mjs';

const LONG = 1800e3; // after half an hour of silence the past is let go

/** stations: [{ net, sta, loc, cha, id }]; last: id → number of its last packet; heard: when that was, in milliseconds */
export function line({ host, port = 18000, stations, last = new Map(), heard = 0, onRecord, log = console.log }) {
  const state = { host, wanted: stations.length, open: false, refused: 0, packets: 0, bytes: 0, bad: 0, calls: 0, heard };
  let socket, wait = 2000, stopped = false, singly = false; // singly: older servers want one question at a time
  const call = () => {
    if (stopped) return;
    state.calls++; state.refused = 0;
    let buf = Buffer.alloc(0), stage = 'hello', answers = 0, begun = false; const ask = [];
    socket = net.connect({ host, port }); socket.setKeepAlive(true, 30e3); socket.setTimeout(30e3, () => { if (stage === 'ask' && !singly) { singly = true; wait = 1000; } socket.destroy(new Error(`silent (${stage})`)); });
    socket.on('connect', () => socket.write('HELLO\r\n'));
    socket.on('error', e => log(host, e.message));
    socket.on('close', () => { state.open = false; if (!stopped) { setTimeout(call, wait).unref?.(); wait = Math.min(wait * 2, 120e3); } });
    socket.on('data', d => {
      state.bytes += d.length; buf = buf.length ? Buffer.concat([buf, d]) : d;
      while (stage !== 'data') {
        const i = buf.indexOf('\r\n'); if (i < 0) return;
        const text = buf.toString('latin1', 0, i); buf = buf.subarray(i + 2); answers++;
        if (stage === 'hello' && answers === 2) {
          stage = 'ask'; answers = 0;
          const again = Date.now() - state.heard < LONG;
          for (const s of stations) ask.push(`STATION ${s.sta} ${s.net}`, `SELECT ${s.loc}${s.cha}.D`, again && last.has(s.id) ? `DATA ${last.get(s.id)}` : 'DATA');
          socket.write((singly ? ask[0] : ask.join('\r\n')) + '\r\n');
        } else if (stage === 'ask') {
          if (text !== 'OK') state.refused++;
          if (answers === ask.length) { stage = 'data'; state.open = true; socket.setTimeout(120e3); socket.write('END\r\n'); log(host, 'is sending', stations.length, 'stations,', state.refused, 'refusals'); } else if (singly) socket.write(ask[answers] + '\r\n');
        }
      }
      let at = 0;
      for (; buf.length - at >= 520; at += 520) {
        if (buf[at] !== 83 || buf[at + 1] !== 76) return socket.destroy(new Error('lost the thread'));
        let r = null; try { r = record(buf.subarray(at + 8, at + 520)); } catch { /* counted below */ }
        state.packets++; state.heard = Date.now(); if (!begun) { begun = true; wait = 2000; }
        if (r) { last.set(r.id, buf.toString('latin1', at + 2, at + 8)); onRecord(r); } else state.bad++;
      }
      buf = at ? Buffer.from(buf.subarray(at)) : buf;
    });
  };
  call();
  return { state, stop() { stopped = true; socket?.destroy(); } };
}
