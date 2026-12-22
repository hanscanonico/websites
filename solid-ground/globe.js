'use strict';
// The globe: a sphere with a map on it, and pins that stand on it. Everything is drawn by three small shaders.
window.Globe = function Globe(canvas) {
  const gl = canvas.getContext('webgl2', { antialias: false, alpha: true, powerPreference: 'low-power' });
  if (!gl) return null;
  const D = 6, RIM = 1 / Math.sqrt(1 - 1 / D / D); // how far away the eye is, in radii; how much larger that makes the outline
  const HEAD = `#version 300 es
precision highp float; precision highp int;
uniform vec2 size; uniform vec2 mid; uniform float R; uniform mat3 turn; uniform float px;
const float D = ${D.toFixed(1)}, RIM = ${RIM.toFixed(6)};
vec2 flat_(vec3 q) { return mid + R * q.xy * D / (D - q.z); }
vec4 clip(vec2 p) { return vec4(p / size * 2. - 1., 0., 1.); }
const vec3 LIGHT = vec3(-.46, .55, .697);
`;
  const program = (vs, fs) => {
    const p = gl.createProgram();
    for (const [type, text] of [[gl.VERTEX_SHADER, HEAD + vs], [gl.FRAGMENT_SHADER, HEAD + 'out vec4 o;\n' + fs]]) { const s = gl.createShader(type); gl.shaderSource(s, text); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS) && !gl.isContextLost()) throw new Error(gl.getShaderInfoLog(s)); gl.attachShader(p, s); }
    ['corner', 'where', 'how', 'look'].forEach((name, i) => gl.bindAttribLocation(p, i, name)); gl.linkProgram(p);
    const u = {}; for (let i = 0, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS) || 0; i < n; i++) { const { name } = gl.getActiveUniform(p, i); u[name] = gl.getUniformLocation(p, name); }
    return { p, u };
  };

  let ball, pins, shade, quad, inst, skin, has = false;
  function build() {
    ball = program(`in vec2 corner; out vec2 at; void main() { at = mid + corner * (R * RIM + 3.); gl_Position = clip(at); }`, `
in vec2 at; uniform sampler2D skin; uniform float ready; uniform vec4 quake; uniform vec4 rings; uniform float faint;
float line(float a, float w, float unit) { return clamp(w * .5 + .5 - abs(a) / unit, 0., 1.); }
void main() {
  vec2 p = (at - mid) / R; float edge = RIM * R - length(at - mid); if (edge < -1.5) discard;
  vec3 d = normalize(vec3(p, -D)); float b = dot(vec3(0., 0., D), d), c = D * D - 1., disc = max(b * b - c, 0.);
  vec3 q = vec3(0., 0., D) + d * (-b - sqrt(disc)); q = normalize(q);
  vec3 w = q * turn; // back to the map
  vec2 uv = vec2(atan(w.y, w.x) / 6.2831853 + .5, .5 - asin(clamp(w.z, -1., 1.)) / 3.14159265), gx = dFdx(uv), gy = dFdy(uv); gx.x -= round(gx.x); gy.x -= round(gy.x);
  vec3 col = mix(vec3(.9, .925, .94), textureGrad(skin, uv, gx, gy).rgb, ready);
  col = mix(col, vec3(dot(col, vec3(.3, .59, .11))) * .4 + .57, faint);
  float lit = max(dot(q, LIGHT), 0.); col *= .87 + .17 * lit; col = mix(col, col * vec3(.72, .77, .86), smoothstep(.42, 0., q.z) * .55);
  if (quake.w > .5) { // the fronts of the waves, worked out from the standard model
    float a = degrees(acos(clamp(dot(w, quake.xyz), -1., 1.))), u = max(fwidth(a), 1e-4) / px;
    float back = rings.w, front = rings.z, wrap = a; // the slow waves fill a band; after the far side they come round again
    if (front > 180.) { float f2 = 360. - front, b2 = 360. - back; float inside = back < 180. ? step(min(back, f2), a) : step(f2, a) * step(a, b2); col = mix(col, vec3(1.), .34 * inside); if (f2 > 0.) { col = mix(col, vec3(.08, .125, .23), line(a - f2, 3.4, u) * .8); col = mix(col, vec3(1.), line(a - f2, 1.8, u)); } }
    else if (front > 0.) { float inside = step(back, a) * step(a, front); col = mix(col, vec3(1.), .34 * inside * smoothstep(back - 2., back + 10., a)); col = mix(col, vec3(.08, .125, .23), line(a - front, 5., u) * .85); col = mix(col, vec3(1.), line(a - front, 3., u)); }
    for (int i = 0; i < 2; i++) { float r = rings[i]; if (r > 0. && r < 180.) { col = mix(col, vec3(.08, .125, .23), line(a - r, i == 0 ? 3. : 3.8, u) * .75); col = mix(col, vec3(1.), line(a - r, i == 0 ? 1.2 : 2., u)); } }
  }
  float rim = clamp(edge / px + .5, 0., 1.); col = mix(vec3(.08, .125, .23), col, clamp(edge / px - .6, 0., 1.) * .55 + .45);
  o = vec4(col * rim, rim);
}`);
    const PIN = `in vec2 corner; in vec3 where; in vec4 how; in vec4 look; // how: height of the head, lowest and highest while it is a blur, how much of a blur; look: shade, size, faintness, picked
uniform float side;`;
    shade = program(PIN + `
out vec2 at; flat out vec4 g; flat out float strong;
void main() {
  vec3 q = turn * where; float l = max(dot(q, LIGHT), .4), h = mix(how.x, how.z * .6, how.w); vec3 s = normalize(q + h * q - LIGHT * (h / l));
  vec2 a = flat_(q), b = flat_(s), along = b - a; float len = length(along); along = len > .01 ? along / len : vec2(1., 0.); vec2 across = vec2(-along.y, along.x); float r = look.y * px * 1.25 + px;
  vec2 c = vec2(corner.x < 0. ? -r : len + r, corner.y * r); at = c; g = vec4(len, r, 0., 0.); strong = q.z > 1. / D ? (1. - look.z) * smoothstep(1. / D, 1. / D + .12, q.z) : 0.; gl_Position = strong > 0. ? clip(a + along * c.x + across * c.y) : vec4(2.);
}`, `in vec2 at; flat in vec4 g; flat in float strong; void main() { float d = length(vec2(at.x - g.x, at.y)) / g.y, t = clamp(at.x / max(g.x, 1.), 0., 1.), s = max((1. - smoothstep(.25, 1., d)) * .34, (1. - smoothstep(.1, .55, abs(at.y) / g.y)) * step(0., at.x) * step(at.x, g.x) * .22); o = vec4(vec3(.05, .09, .2) * s, s) * strong; }`);
    pins = program(PIN + `
out vec2 at; flat out vec4 g; flat out vec4 k; flat out vec2 e; flat out float behind; out vec2 screen;
void main() {
  vec3 q = turn * where; behind = q.z > 1. / D ? 0. : 1.; bool draw = behind == side;
  vec2 a = flat_(q), b = flat_(q * (1. + how.x)), top = flat_(q * (1. + max(how.x, mix(how.x, how.z, how.w)))), along = top - a; float len = length(along); along = len > .5 ? along / len : vec2(0., 1.);
  float grow = D / (D - q.z * (1. + how.x)), r = look.y * px * grow; vec2 across = vec2(-along.y, along.x); float pad = r + 2. * px;
  vec2 c = vec2(corner.x < 0. ? -pad : len + pad, corner.y * pad); at = c; screen = a + along * c.x + across * c.y;
  g = vec4(dot(b - a, along), r, dot(flat_(q * (1. + how.y)) - a, along), dot(flat_(q * (1. + how.z)) - a, along)); k = look; e = vec2(how.w, dot(b - a, across)); gl_Position = draw ? clip(screen) : vec4(2.);
}`, `in vec2 at; in vec2 screen; flat in vec4 g; flat in vec4 k; flat in vec2 e; flat in float behind;
void main() {
  if (behind > .5 && length(screen - mid) < RIM * R) discard;
  vec3 ink = vec3(.078, .125, .227); float stem = clamp(.55 * px + .5 - abs(at.y), 0., 1.) * step(-.5, at.x) * step(at.x, max(g.x, g.w * e.x));
  float d = length(at - vec2(g.x, e.y)), disc = clamp(g.y + .5 - d, 0., 1.), rim = clamp(d - (g.y - 1.15 * px - k.w * px) + .5, 0., 1.);
  vec3 fill = mix(vec3(1.), ink, k.x); vec3 col = ink; float a = stem * .8;
  float lo = g.z, hi = g.w, w = g.y * .72, y = clamp(at.x, lo, hi), blur = clamp(w + .5 - length(vec2(at.x - y, at.y)), 0., 1.) * e.x; // too quick to follow: the head becomes a streak
  vec3 streak = mix(vec3(1.), ink, .25 + .75 * k.x); float sa = blur * .82; col = mix(col, streak, sa); a = max(a, sa);
  float ha = disc * (1. - e.x); col = mix(col, mix(fill, ink, rim), ha); a = max(a, ha); a *= 1. - k.z * .75; o = vec4(col * a, a);
}`);
    quad = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, quad); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW); inst = gl.createBuffer();
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, inst); for (const [i, n, at] of [[1, 3, 0], [2, 4, 12], [3, 4, 28]]) { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, n, gl.FLOAT, false, 44, at); gl.vertexAttribDivisor(i, 1); }
    skin = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, skin); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([230, 236, 240, 255])); has = false;
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.disable(gl.DEPTH_TEST);
  }
  build();

  const me = { lat: 20, lon: 10, zoom: 1, dpr: 1, width: 0, height: 0, x: 0, y: 0, radius: 100, lost: false }; let picture = null, sheet = new Float32Array(0), order = [], turned = new Float32Array(9);
  me.wear = img => { picture = img; const most = gl.getParameter(gl.MAX_TEXTURE_SIZE); let src = img; if (img.naturalWidth > most) { src = document.createElement('canvas'); src.width = most; src.height = most / 2; src.getContext('2d').drawImage(img, 0, 0, most, most / 2); }
    gl.bindTexture(gl.TEXTURE_2D, skin); gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src); gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    const f = gl.getExtension('EXT_texture_filter_anisotropic'); if (f) gl.texParameterf(gl.TEXTURE_2D, f.TEXTURE_MAX_ANISOTROPY_EXT, 4); has = true; };
  me.resize = (w, h, dpr) => { me.width = w; me.height = h; me.dpr = dpr; const W = Math.round(w * dpr), H = Math.round(h * dpr); if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H; } };
  const rad = Math.PI / 180; me.dir = (lat, lon) => { const a = lat * rad, b = lon * rad; return [Math.cos(a) * Math.cos(b), Math.cos(a) * Math.sin(b), Math.sin(a)]; };
  const face = () => { const a = me.lat * rad, b = me.lon * rad, sa = Math.sin(a), ca = Math.cos(a), sb = Math.sin(b), cb = Math.cos(b); turned.set([-sb, -sa * cb, ca * cb, cb, -sa * sb, ca * sb, 0, ca, sa]); return turned; }; // column by column
  const see = p => { const m = turned; return [m[0] * p[0] + m[3] * p[1] + m[6] * p[2], m[1] * p[0] + m[4] * p[1] + m[7] * p[2], m[2] * p[0] + m[5] * p[1] + m[8] * p[2]]; };
  /** where a point is on the page, in CSS pixels, and whether it is on this side */
  me.place = (p, up = 0) => { face(); const q = see(p), s = me.radius * (1 + up) * D / (D - q[2] * (1 + up)); return { x: me.x + q[0] * s, y: me.y - q[1] * s, front: q[2] > 1 / D, z: q[2] }; };
  /** what point of the Earth is under a point of the page, or nothing */
  me.under = (x, y) => { const X = (x - me.x) / me.radius, Y = -(y - me.y) / me.radius, l = Math.hypot(X, Y, D), dx = X / l, dy = Y / l, dz = -D / l, b = D * dz, disc = b * b - (D * D - 1); if (disc < 0) return null; const t = -b - Math.sqrt(disc), q = [dx * t, dy * t, D + dz * t], m = face(), w = [m[0] * q[0] + m[1] * q[1] + m[2] * q[2], m[3] * q[0] + m[4] * q[1] + m[5] * q[2], m[6] * q[0] + m[7] * q[1] + m[8] * q[2]]; return { lat: Math.asin(Math.max(-1, Math.min(1, w[2]))) / rad, lon: Math.atan2(w[1], w[0]) / rad }; };
  /** list: [{p, h, low, high, blur, shade, size, faint, picked}], quake: {p, first, second, front, back} in degrees */
  me.draw = (list, quake, faint = 0) => {
    if (me.lost || gl.isContextLost()) return; const n = list.length, k = me.dpr; if (sheet.length < n * 11) { sheet = new Float32Array(n * 11); }
    face(); if (order.length !== n) order = Array.from({ length: n }, (_, i) => i); for (const s of list) s.z = turned[2] * s.p[0] + turned[5] * s.p[1] + turned[8] * s.p[2]; order.sort((a, b) => list[a].z - list[b].z);
    for (let j = 0, o = 0; j < n; j++, o += 11) { const s = list[order[j]]; sheet[o] = s.p[0]; sheet[o + 1] = s.p[1]; sheet[o + 2] = s.p[2]; sheet[o + 3] = s.h; sheet[o + 4] = s.low; sheet[o + 5] = s.high; sheet[o + 6] = s.blur; sheet[o + 7] = s.shade; sheet[o + 8] = s.size; sheet[o + 9] = s.faint; sheet[o + 10] = s.picked ? 1 : 0; }
    gl.viewport(0, 0, canvas.width, canvas.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.bindBuffer(gl.ARRAY_BUFFER, inst); gl.bufferData(gl.ARRAY_BUFFER, sheet.subarray(0, n * 11), gl.DYNAMIC_DRAW);
    const use = ({ p, u }) => { gl.useProgram(p); gl.uniform2f(u.size, canvas.width, canvas.height); gl.uniform2f(u.mid, me.x * k, canvas.height - me.y * k); gl.uniform1f(u.R, me.radius * k); gl.uniformMatrix3fv(u.turn, false, turned); gl.uniform1f(u.px, k); return u; };
    let u = use(pins); gl.uniform1f(u.side, 1); if (n) gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, n);
    u = use(ball); gl.uniform1f(u.ready, has ? 1 : 0); gl.uniform1f(u.faint, faint); if (quake) { gl.uniform4f(u.quake, ...quake.p, 1); gl.uniform4f(u.rings, quake.first, quake.second, quake.front, quake.back); } else gl.uniform4f(u.quake, 0, 0, 1, 0); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    if (n) { use(shade); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, n); u = use(pins); gl.uniform1f(u.side, 0); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, n); }
  };
  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); me.lost = true; });
  canvas.addEventListener('webglcontextrestored', () => { build(); if (picture) me.wear(picture); me.lost = false; });
  return me;
};
