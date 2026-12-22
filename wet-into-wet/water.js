/* A sheet of watercolour paper, worked out on the graphics card (WebGL 2, no library).

   Every point of the sheet knows how deep the water stands on it, how damp the paper is, and how much of eight pigments
   floats in the water or lies on the paper. A step moves water from high to low and down the slope, lets it carry
   its pigment along, dries it a little, more at the edges, and lets pigment settle and lift again.

   Settling, lifting and granulation, and the way light goes through the layers, follow
   Curtis, Anderson, Seims, Fleischer and Salesin, "Computer-Generated Watercolor", SIGGRAPH 1997,
   with their numbers for the pigments. The water itself is simpler than theirs: a thin film without momentum. */

const PIGMENTS = [ // absorbs (r, g, b), scatters (r, g, b), how fast it sinks, how hard it holds on, how much it gathers in the hollows
  { id: 'rose', name: 'Quinacridone rose', K: [.22, 1.47, .57], S: [.05, .003, .03], sinks: .02, holds: 5.5, grain: .81 },
  { id: 'red', name: 'Indian red', K: [.46, 1.07, 1.5], S: [1.28, .38, .21], sinks: .05, holds: 7, grain: .4 },
  { id: 'orange', name: 'Brilliant orange', K: [.13, .81, 3.45], S: [.005, .009, .007], sinks: .01, holds: 1, grain: .14 },
  { id: 'yellow', name: 'Hansa yellow', K: [.06, .21, 1.78], S: [.5, .88, .009], sinks: .06, holds: 1, grain: .08 },
  { id: 'green', name: 'Phthalo green', K: [1.55, .47, .63], S: [.01, .05, .035], sinks: .02, holds: 1, grain: .12 },
  { id: 'cerulean', name: 'Cerulean blue', K: [1.52, .32, .25], S: [.06, .26, .4], sinks: .01, holds: 1, grain: .31 },
  { id: 'ultramarine', name: 'French ultramarine', K: [.86, .86, .06], S: [.005, .005, .09], sinks: .01, holds: 3.1, grain: .91 },
  { id: 'umber', name: 'Burnt umber', K: [.74, 1.54, 2.1], S: [.09, .09, .004], sinks: .09, holds: 9.3, grain: .9 },
];

/* Kubelka and Munk's sums, for one colour channel: light through a layer of thickness x, over something that reflects `under`. */
function layer(K, S, x, under) {
  if (x <= 0) return under;
  const s = Math.max(S, 1e-4), a = 1 + K / s, b = Math.sqrt(a * a - 1), t = Math.min(b * s * x, 40), c = a * Math.sinh(t) + b * Math.cosh(t), R = Math.sinh(t) / c, T = b / c;
  return R + T * T * under / (1 - R * under);
}
const PAPER = [.984, .984, .98];
function tint(mix, under = PAPER) { // mix: how much of each pigment. Gives [r, g, b], 0 to 1
  const x = mix.reduce((a, b) => a + b, 0);
  return [0, 1, 2].map(c => layer(mix.reduce((a, m, i) => a + m * PIGMENTS[i].K[c], 0) / (x || 1), mix.reduce((a, m, i) => a + m * PIGMENTS[i].S[c], 0) / (x || 1), x, under[c]));
}
const css = rgb => `rgb(${rgb.map(v => Math.round(255 * Math.min(1, Math.max(0, v)))).join(' ')})`;

const HEAD = `#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
const ivec2 E = ivec2(1, 0), O = ivec2(0, 1);
#define AT(t, q) texelFetch(t, clamp(q, ivec2(0), textureSize(t, 0) - 1), 0)
float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
`;
const SHADERS = {
  /* the paper: r how high it stands, g how easily water passes, b fine grain */
  paper: `uniform float seed, scale; out vec4 o;
void main() {
  vec2 p = gl_FragCoord.xy / scale + seed * 37.;
  vec2 w = p + 3. * vec2(noise(p * .07), noise(p * .07 + 9.));
  float pit = 1.; for (int i = -1; i < 2; i++) for (int j = -1; j < 2; j++) { vec2 c = floor(w / 5.2) + vec2(i, j), at = c + .5 + .42 * (vec2(hash(c), hash(c + 71.)) * 2. - 1.); pit = min(pit, length(w / 5.2 - at)); }
  float h = .16 * smoothstep(0., .9, pit) + .34 * noise(w * .24) + .3 * noise(w * .5 + 5.) + .2 * noise(p * .95 + 2.);
  float ease = .5 * noise(p * .035 + 3.) + .3 * noise(p * .09 + 8.) + .2 * noise(p * .27);
  o = vec4(smoothstep(.16, .84, h), smoothstep(.15, .85, ease), noise(p * 1.1), 0.);
}`,
  /* how much of the neighbourhood is wet, small and blurred: it tells a point how close the edge is */
  near: `uniform sampler2D W; uniform vec2 way; uniform int first; out vec4 o;
void main() {
  ivec2 p = ivec2(gl_FragCoord.xy); float s = 0.;
  if (first == 1) { for (int i = 0; i < 4; i++) for (int j = 0; j < 4; j++) s += smoothstep(.015, .06, AT(W, p * 4 + ivec2(i, j)).r); o = vec4(s / 16.); return; }
  float g[4] = float[](.27, .22, .11, .035); s = AT(W, p).r * g[0]; for (int i = 1; i < 4; i++) s += g[i] * (AT(W, p + ivec2(way) * i).r + AT(W, p - ivec2(way) * i).r); o = vec4(s);
}`,
  /* how much water leaves each point: to the right, left, up and down */
  flow: `uniform sampler2D W, H, N; uniform vec2 tilt; uniform vec4 k; uniform float time, scale; uniform int far; out vec4 o; // k: ease of flow, relief of the paper, what a dry edge holds back, slow currents
float swirl(vec2 p) { p /= scale; return noise(p * .021 + vec2(time, 3.)) * 26. + noise(p * .055 + vec2(7., -time * 1.7)) * 9.; }
void main() {
  ivec2 p = ivec2(gl_FragCoord.xy), size = textureSize(W, 0); vec4 w = AT(W, p), g = AT(H, p), out_ = vec4(0.); o = out_;
  if (w.r < 1e-3) return;
  float top = w.r + g.r * k.y, film = k.x * w.r / (.45 + w.r), ease = film * (.12 + 1.5 * g.g * g.g);
  ivec2 d[4] = ivec2[](E, -E, O, -O); vec2 c = vec2(p), lean = tilt; vec4 turn = vec4(0.);
  if (dot(tilt, tilt) > 0.) { vec2 q = c / scale; lean += mix(1.5, .16, smoothstep(.5, .92, texture(N, (c + .5) / vec2(size)).r)) * length(tilt) * (vec2(noise(q * .05 + 4.), noise(q * .05 + 40.)) - .5); } // no drip runs quite straight, but a wide wash does
  if (far == 1) { float a = swirl(c + vec2(1., 1.)), b = swirl(c + vec2(1., 0.)), e = swirl(c + vec2(0., 1.)), z = swirl(c); turn = k.w * vec4(a - b, z - e, e - a, b - z); }
  for (int i = 0; i < 4; i++) { // where the paper is wet all the way, water may move several points at once
    ivec2 q = p + d[i] * far; float slip = dot(lean, vec2(d[i])) * film * min(1., w.r * 1.4); if (q.x < 0 || q.y < 0 || q.x >= size.x || q.y >= size.y) { out_[i] = max(0., slip) * .7; continue; } // over the edge of the sheet
    vec4 n = AT(W, q), m = AT(H, q); if (n.a > .5 || (far > 1 && min(n.r, AT(W, p + d[i] * (far / 2)).r) < .05)) continue;
    float push = top - n.r - m.r * k.y, dry = 1. - smoothstep(.004, .05, n.r);
    float wide = texture(N, (vec2(q) + .5) / vec2(size)).r;
    if (dry > 0.) push += min(0., slip / max(ease, .01)) - dry * k.z * (1. - .95 * smoothstep(.12, .5, n.g)) * (.8 + .4 * m.g + .3 * m.b) * (1. + 1.8 * (.5 - wide)); // a thin tongue finds it harder than a broad front
    out_[i] = max(0., push * ease + (dry > 0. ? max(0., slip) * smoothstep(-.1, .1, w.r - 1.45 + 1.05 * m.g - 1.3 * (.5 - wide)) : slip) + turn[i] * min(w.r, n.r));
  }
  float all = out_.x + out_.y + out_.z + out_.w, most = .35 * w.r; o = all > most ? out_ * most / all : out_;
}`,
  /* water: r depth, g damp in the paper, b whether this point was ever painted, a masking fluid */
  water: `uniform sampler2D W, F, H, N, Stamp; uniform vec4 seg, brush, dry; uniform int mode, far; out vec4 o; // dry: from the surface, more at the edge, into the paper, out of the paper
BRUSH
void main() {
  ivec2 p = ivec2(gl_FragCoord.xy); vec4 w = AT(W, p), f = AT(F, p), g = AT(H, p);
  ivec2 size = textureSize(W, 0), e = E * far, u = O * far;
  float h = w.r - f.x - f.y - f.z - f.w + (p.x >= far ? AT(F, p - e).x : 0.) + (p.x < size.x - far ? AT(F, p + e).y : 0.) + (p.y >= far ? AT(F, p - u).z : 0.) + (p.y < size.y - far ? AT(F, p + u).w : 0.);
  float edge = 1. - texture(N, gl_FragCoord.xy / vec2(size)).r, s = w.g;
  float drink = min(h, dry.z * max(0., .55 + .45 * g.r - s)); h -= drink; s += drink * 1.6;
  h = max(0., h - dry.x * (1. + dry.y * pow(edge, 4.)));
  s += .06 * (max(0., AT(W, p + E).g - s - .25) + max(0., AT(W, p - E).g - s - .25) + max(0., AT(W, p + O).g - s - .25) + max(0., AT(W, p - O).g - s - .25)) * (.3 + g.g);
  if (h < .01) s = max(0., s - dry.w);
  float m = touch(g), a = w.a;
  if (a > .5) { h = 0.; s = 0.; m = mode == 3 ? m : 0.; }
  if (mode == 1 || mode == 5) h += max(0., brush.y * m - h) * .5;
  if (mode == 2) { h *= 1. - .55 * m; s *= 1. - .1 * m; }
  if (mode == 3) a = max(a, step(.5, m));
  if (mode == 6) a = 0.;
  if (mode == 4) h += brush.y * m;
  o = vec4(h, clamp(s, 0., 1.), h > .01 ? 1. : w.b, a);
}`,
  /* pigment: carried by the water, spreading in it, sinking and lifting. Two textures float, two lie on the paper */
  paint: `uniform sampler2D W, V, F, H, P0, P1, D0, D1, Stamp; uniform vec4 seg, brush, c0, c1, sink0, sink1, hold0, hold1, grain0, grain1; uniform float spread, pace; uniform int mode, far;
layout(location = 0) out vec4 a0; layout(location = 1) out vec4 a1; layout(location = 2) out vec4 b0; layout(location = 3) out vec4 b1;
BRUSH
void main() {
  ivec2 p = ivec2(gl_FragCoord.xy), size = textureSize(W, 0); vec4 w = AT(W, p), f = AT(F, p), g = AT(H, p); float now = AT(V, p).r;
  vec4 p0 = AT(P0, p), p1 = AT(P1, p), d0 = AT(D0, p), d1 = AT(D1, p); float damp = AT(V, p).g, rise = .5 + (g.r - .5) * .2;
  float hi = max(w.r, 1e-3), keep = 1. - min(1., (f.x + f.y + f.z + f.w) / hi); vec4 n0 = p0 * keep, n1 = p1 * keep; vec4 ci0 = p0 / hi, ci1 = p1 / hi;
  ivec2 d[4] = ivec2[](E, -E, O, -O); int back[4] = int[](1, 0, 3, 2);
  for (int i = 0; i < 4; i++) {
    ivec2 q = p + d[i] * far; if (q.x < 0 || q.y < 0 || q.x >= size.x || q.y >= size.y) continue;
    vec4 wj = AT(W, q); if (wj.r < 1e-3) continue; vec4 q0 = AT(P0, q) / wj.r, q1 = AT(P1, q) / wj.r; float in_ = AT(F, q)[back[i]];
    n0 += q0 * in_; n1 += q1 * in_;
    float both = min(w.r, wj.r); if (far == 1 && both > .02) { float r = min(.21 * both, spread * both * min(1., both) * (1. + 1.4 * smoothstep(.5, 1.2, both)) * (.2 + .4 * (g.g + AT(H, q).g))); n0 += r * (q0 - ci0); n1 += r * (q1 - ci1); }
  }
  float m = touch(g); if (w.a > .5) m = 0.;
  if (mode == 1 || mode == 5) { float add = max(0., brush.y * m - w.r) * .5, swap = .09 * m * min(1., now); n0 += c0 * add; n1 += c1 * add; n0 = mix(n0, c0 * now, swap); n1 = mix(n1, c1 * now, swap); }
  if (mode == 4) { n0 += c0 * brush.y * m; n1 += c1 * brush.y * m; }
  if (mode == 2) { n0 *= 1. - .55 * m; n1 *= 1. - .55 * m; float wet = smoothstep(.02, .3, w.r + w.g); d0 *= 1. - .16 * m * wet / hold0; d1 *= 1. - .16 * m * wet / hold1; }
  if (now > .004) {
    vec4 down0 = n0 * (1. - rise * grain0) * sink0 * pace, down1 = n1 * (1. - rise * grain1) * sink1 * pace;
    float lift = pace * smoothstep(.0, .4, now); vec4 up0 = d0 * (1. + (rise - 1.) * grain0) * sink0 / hold0 * lift, up1 = d1 * (1. + (rise - 1.) * grain1) * sink1 / hold1 * lift;
    n0 += up0 - down0; n1 += up1 - down1; d0 += down0 - up0; d1 += down1 - up1;
  } else if (damp < .08) { d0 += n0; d1 += n1; n0 = n1 = vec4(0.); } // while the paper is damp the pigment is still loose
  a0 = max(n0, 0.); a1 = max(n1, 0.); b0 = max(d0, 0.); b1 = max(d1, 0.);
}`,
  /* light through the wash, over what has dried below, with the grain of the paper and the shine of the water */
  show: `uniform sampler2D W, H, A0, A1, B0, B1, U; uniform vec3 K[8], S[8]; uniform vec4 grain0, grain1; uniform vec2 full; uniform float shine; uniform int only; out vec4 o;
vec4 soft(sampler2D t, vec2 uv) { // smooth between points: a cubic spline in four looks
  vec2 size = vec2(textureSize(t, 0)), x = uv * size - .5, f = fract(x), q = f * f, c = q * f; x -= f; vec2 w0 = (1. - 3. * f + 3. * q - c) / 6., w1 = (4. - 6. * q + 3. * c) / 6., w3 = c / 6., w2 = 1. - w0 - w1 - w3, a = w0 + w1, b = w2 + w3, l = (x - .5 + w1 / a) / size, h = (x + 1.5 + w3 / b) / size;
  return a.y * (a.x * texture(t, l) + b.x * texture(t, vec2(h.x, l.y))) + b.y * (a.x * texture(t, vec2(l.x, h.y)) + b.x * texture(t, h));
}
void main() {
  vec2 uv = gl_FragCoord.xy / full; vec4 w = soft(W, uv); float edge = smoothstep(.28, .62, w.b) / max(w.b, .3), high = texture(H, uv).r;
  vec4 a = (soft(A0, uv) + soft(B0, uv)) * edge * (1. + .26 * grain0 * (.5 - high)), b = (soft(A1, uv) + soft(B1, uv)) * edge * (1. + .26 * grain1 * (.5 - high));
  float x = 0.; vec3 k = vec3(0.), s = vec3(0.); for (int i = 0; i < 4; i++) { x += a[i] + b[i]; k += a[i] * K[i] + b[i] * K[i + 4]; s += a[i] * S[i] + b[i] * S[i + 4]; }
  vec3 c = texture(U, uv).rgb;
  if (x > 1e-4) { k /= x; s = max(s / x, 1e-4); vec3 A = 1. + k / s, B = sqrt(A * A - 1.), t = min(B * s * x, 40.), z = A * sinh(t) + B * cosh(t), R = sinh(t) / z, T = B / z; c = R + T * T * c / (1. - R * c); }
  if (only == 1) { o = vec4(c, 1.); return; }
  vec2 px = 1. / full, e = vec2(1.5, 0.), far = vec2(4., 0.) * full.x / vec2(textureSize(W, 0)).x; float wet = smoothstep(.02, .3, w.r) * shine;
  vec2 grit = vec2(texture(H, uv + e * px).r - texture(H, uv - e * px).r, texture(H, uv + e.yx * px).r - texture(H, uv - e.yx * px).r);
  vec2 bead = vec2(texture(W, uv + far * px).r - texture(W, uv - far * px).r, texture(W, uv + far.yx * px).r - texture(W, uv - far.yx * px).r);
  c *= 1. + .1 * dot(grit, vec2(-.74, .67)) * (1. - .7 * wet);
  // a window behind you, seen in the wet paint
  vec2 v = (uv - .5) * vec2(full.x / full.y, 1.) + bead * .16 + grit * .02; v = vec2(v.x + v.y * .35 + .55, v.y - .16) / vec2(.3, .26); vec2 bar = abs(fract(v * .5 + .5) * 2. - 1.);
  float pane = smoothstep(1.03, .97, max(abs(v.x), abs(v.y))) * smoothstep(.03, .09, min(abs(v.x), abs(v.y)));
  c *= 1. - .04 * wet; c = mix(c, vec3(1.), wet * (.2 * pane + .4 * smoothstep(.3, 1., dot(bead, vec2(.64, -.77)))));
  if (w.a > .2) c = mix(c, vec3(.83, .88, .78), .45 * smoothstep(.35, .6, w.a));
  o = vec4(c, 1.);
}`,
  /* what has dried here, and is about to become part of the paper */
  probe: `uniform sampler2D W; uniform float turn; out vec4 o;
void main() { ivec2 p = ivec2(gl_FragCoord.xy); vec2 cell = vec2(textureSize(W, 0)) / 12.; float r = 0., g = 0.; for (int i = 0; i < 10; i++) for (int j = 0; j < 10; j++) { vec4 w = AT(W, ivec2((vec2(p) + (vec2(i, j) + turn) / 10.) * cell)); r = max(r, w.r); g = max(g, w.g * step(w.a, .5)); } o = vec4(r, g, 0., 1.); }`,
  copy: `uniform sampler2D A; out vec4 o; void main() { o = AT(A, ivec2(gl_FragCoord.xy)); }`,
  dried: `uniform sampler2D W, D0, D1; layout(location = 0) out vec4 b0; layout(location = 1) out vec4 b1;
void main() { ivec2 p = ivec2(gl_FragCoord.xy); vec4 w = AT(W, p); float t = .8 * step(w.r, .004) * step(w.g, .08); b0 = AT(D0, p) * t; b1 = AT(D1, p) * t; }`,
  less: `uniform sampler2D P0, P1, D0, D1, B0, B1; layout(location = 0) out vec4 a0; layout(location = 1) out vec4 a1; layout(location = 2) out vec4 b0; layout(location = 3) out vec4 b1;
void main() { ivec2 p = ivec2(gl_FragCoord.xy); a0 = AT(P0, p); a1 = AT(P1, p); b0 = max(AT(D0, p) - AT(B0, p), 0.); b1 = max(AT(D1, p) - AT(B1, p), 0.); }`,
};
const BRUSH = `float touch(vec4 g) {
  if (mode == 0 || mode == 6) return 0.;
  vec2 p = gl_FragCoord.xy;
  if (mode == 5) { vec2 u = p / vec2(textureSize(W, 0)); float s = texture(Stamp, vec2(u.x, 1. - u.y)).r; return s * step(seg.x, p.x) * step(p.x, seg.z) * step(seg.y, p.y) * step(p.y, seg.w); }
  vec2 v = seg.zw - seg.xy; float t = clamp(dot(p - seg.xy, v) / max(dot(v, v), 1e-4), 0., 1.), r = brush.x, d = length(p - seg.xy - v * t) - r + (g.b - .5) * min(1.6, r * .2);
  float m = mode == 4 ? exp(-3. * pow(max(0., d + r) / (r * (.65 + .7 * g.g)), 2.)) : 1. - smoothstep(-min(1.5, r * .4), min(.8, r * .3), d);
  if (brush.z <= 0.) return m;
  vec2 way = dot(v, v) > .01 ? normalize(v) : vec2(1., 0.); float hair = noise(vec2(dot(p, vec2(-way.y, way.x)) * .55, dot(p, way) * .035)); // the hairs of the brush draw streaks
  return m * smoothstep(brush.z - .07, brush.z + .07, .62 * g.r + .38 * hair + (g.b - .5) * .08 + .06);
}`;

const RATES = { ease: .24, relief: .07, hold: 1.35, swirl: .05, drift: .0004, dry: .00012, edge: 90, drink: .00025, damp: .00005, spread: .12, pace: .08 };

const PROGRAMS = new WeakMap;
function programs(gl) {
  if (PROGRAMS.has(gl)) return PROGRAMS.get(gl);
  const part = (type, text) => { const s = gl.createShader(type); gl.shaderSource(s, text); gl.compileShader(s); return s; }, vs = part(gl.VERTEX_SHADER, `#version 300 es
void main() { gl_Position = vec4(vec2(gl_VertexID == 1 ? 3. : -1., gl_VertexID == 2 ? 3. : -1.), 0., 1.); }`), out = {};
  const made = Object.entries(SHADERS).map(([name, text]) => { const p = gl.createProgram(), fs = part(gl.FRAGMENT_SHADER, HEAD + text.replace('BRUSH\n', BRUSH + '\n')); gl.attachShader(p, vs); gl.attachShader(p, fs); gl.linkProgram(p); return [name, p, fs]; });
  for (const [name, p, fs] of made) { if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(`${name}: ${gl.getShaderInfoLog(fs) || gl.getProgramInfoLog(p)}`); const at = {}, count = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); for (let i = 0; i < count; i++) { const u = gl.getActiveUniform(p, i), key = u.name.replace('[0]', ''); at[key] = { where: gl.getUniformLocation(p, u.name), type: u.type }; } out[name] = { p, at }; }
  PROGRAMS.set(gl, out); return out;
}

function Sheet(canvas, { wide, high, scale = 1, seed = 1, still = false } = {}) {
  const gl = canvas.getContext('webgl2', { alpha: false, antialias: false, depth: false, preserveDrawingBuffer: still, powerPreference: 'high-performance' });
  if (!gl || !(gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float'))) return null;
  const n = Math.max(8, Math.round(wide * scale)), m = Math.max(8, Math.round(high * scale)), quad = gl.createVertexArray(); gl.bindVertexArray(quad); gl.disable(gl.DEPTH_TEST); while (gl.getError()) {} // a clean start
  const progs = programs(gl), mine = [];

  const texture = (w, h, float = true) => { const t = gl.createTexture(); mine.push([t, 'deleteTexture']); gl.bindTexture(gl.TEXTURE_2D, t); gl.texStorage2D(gl.TEXTURE_2D, 1, float ? gl.RGBA16F : gl.RGBA8, w, h); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v); return t; };
  const target = (w, h, k = 1, float = true) => { const f = gl.createFramebuffer(); mine.push([f, 'deleteFramebuffer']); const t = Array.from({ length: k }, () => texture(w, h, float)); gl.bindFramebuffer(gl.FRAMEBUFFER, f); t.forEach((x, i) => gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0 + i, gl.TEXTURE_2D, x, 0)); gl.drawBuffers(t.map((_, i) => gl.COLOR_ATTACHMENT0 + i)); return { f, t, w, h }; };
  const pair = (...a) => { const p = [target(...a), target(...a)]; return { get now() { return p[0]; }, get next() { return p[1]; }, turn() { p.reverse(); } }; };
  const small = [Math.ceil(n / 4), Math.ceil(m / 4)], paper = target(n, m), flow = target(n, m), near = pair(...small), water = pair(n, m), paint = pair(n, m, 4), dust = target(n, m, 2), relief = target(canvas.width, canvas.height, 1, false), under = pair(canvas.width, canvas.height, 1, false), blank = texture(1, 1), few = target(12, 12, 1, false), old = { water: target(n, m), paint: target(n, m, 4), under: target(canvas.width, canvas.height, 1, false), any: false };
  let stamp = texture(4, 4, false), slope = [0, 0], steps = 0, blow = 1;

  function pass(name, to, values) {
    const { p, at } = progs[name]; gl.useProgram(p); gl.bindFramebuffer(gl.FRAMEBUFFER, to ? to.f : null); gl.viewport(0, 0, to ? to.w : canvas.width, to ? to.h : canvas.height); let unit = 0;
    for (const k in values) { const u = at[k], v = values[k]; if (!u) continue; if (u.type === gl.SAMPLER_2D) { gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, v); gl.uniform1i(u.where, unit++); } else if (u.type === gl.INT) gl.uniform1i(u.where, v); else if (u.type === gl.FLOAT) gl.uniform1f(u.where, v); else if (u.type === gl.FLOAT_VEC2) gl.uniform2fv(u.where, v); else if (u.type === gl.FLOAT_VEC3) gl.uniform3fv(u.where, v); else gl.uniform4fv(u.where, v); }
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  const eight = key => [PIGMENTS.slice(0, 4).map(p => p[key]), PIGMENTS.slice(4).map(p => p[key])], [sink0, sink1] = eight('sinks'), [hold0, hold1] = eight('holds'), [grain0, grain1] = eight('grain');
  const K = PIGMENTS.flatMap(p => p.K), S = PIGMENTS.flatMap(p => p.S), NONE = { mode: 0, seg: [0, 0, 0, 0], brush: [1, 0, 0, 0], c0: [0, 0, 0, 0], c1: [0, 0, 0, 0] };
  const wipe = (t, c) => { for (const x of [t.now, t.next]) for (let i = 0; i < x.t.length; i++) { gl.bindFramebuffer(gl.FRAMEBUFFER, x.f); gl.clearBufferfv(gl.COLOR, i, c); } };

  const sheet = {
    n, m, scale, gl,
    clean() { wipe(water, [0, 0, 0, 0]); wipe(paint, [0, 0, 0, 0]); wipe(under, [...PAPER, 1]); wipe(near, [0, 0, 0, 0]); steps = 0; },
    tilt(x, y) { slope = [x, -y]; },
    dryer(on) { blow = on ? 14 : 1; },
    letters(source) { gl.deleteTexture(stamp); stamp = texture(source.width, source.height, false); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, gl.RGBA, gl.UNSIGNED_BYTE, source); },
    /* one step of time, with or without a touch of the brush. Places are in page pixels from the top left. */
    step(touch) {
      const b = touch ? { mode: touch.mode, seg: touch.mode === 5 ? [touch.x0 * scale, m - touch.y1 * scale, touch.x1 * scale, m - touch.y0 * scale] : [touch.x0 * scale, m - touch.y0 * scale, touch.x1 * scale, m - touch.y1 * scale], brush: [touch.size * scale, touch.depth, touch.dry || 0, 0], c0: touch.mix.slice(0, 4), c1: touch.mix.slice(4) } : NONE;
      if (steps % 4 === 0) { pass('near', near.next, { W: water.now.t[0], first: 1, way: [0, 0] }); near.turn(); for (const way of [[1, 0], [0, 1]]) { pass('near', near.next, { W: near.now.t[0], first: 0, way }); near.turn(); } }
      const far = [1, 2, 1, 4][steps % 4], tick = steps % 8 === 0 ? 8 * blow : 0; // half floats can't take away very little at a time, so it dries in every eighth step
      pass('flow', flow, { W: water.now.t[0], H: paper.t[0], N: near.now.t[0], tilt: slope, k: [RATES.ease, RATES.relief, RATES.hold, RATES.swirl], time: steps * RATES.drift, scale, far });
      pass('water', water.next, { W: water.now.t[0], F: flow.t[0], H: paper.t[0], N: near.now.t[0], Stamp: stamp, ...b, dry: [RATES.dry * tick, RATES.edge, RATES.drink * tick, RATES.damp * tick], far });
      const [P0, P1, D0, D1] = paint.now.t; pass('paint', paint.next, { W: water.now.t[0], V: water.next.t[0], F: flow.t[0], H: paper.t[0], P0, P1, D0, D1, Stamp: stamp, ...b, sink0, sink1, hold0, hold1, grain0, grain1, spread: RATES.spread, pace: RATES.pace, far });
      water.turn(); paint.turn(); steps++;
    },
    /* what is dry becomes part of the paper, so that the next wash lies over it as a glaze */
    settle() {
      const [P0, P1, D0, D1] = paint.now.t, W = water.now.t[0]; pass('dried', dust, { W, D0, D1 }); const [B0, B1] = dust.t;
      pass('show', under.next, { W, H: relief.t[0], A0: blank, A1: blank, B0, B1, U: under.now.t[0], K, S, grain0, grain1, full: [canvas.width, canvas.height], shine: 0, only: 1 }); under.turn();
      pass('less', paint.next, { P0, P1, D0, D1, B0, B1 }); paint.turn();
    },
    draw(shine = 1) { const [A0, A1, B0, B1] = paint.now.t; pass('show', null, { W: water.now.t[0], H: relief.t[0], A0, A1, B0, B1, U: under.now.t[0], K, S, grain0, grain1, full: [canvas.width, canvas.height], shine, only: 0 }); },
    /* the deepest water and the dampest paper, 0 to 1 */
    wet() { const out = new Uint8Array(576); pass('probe', few, { W: water.now.t[0], turn: (steps * .37) % 1 }); gl.readPixels(0, 0, 12, 12, gl.RGBA, gl.UNSIGNED_BYTE, out); let a = 0, b = 0; for (let i = 0; i < 576; i += 4) { a = Math.max(a, out[i]); b = Math.max(b, out[i + 1]); } return [a / 255, b / 255]; },
    /* the painting without the paper's grain, and a way to start from such a picture, as big as the canvas */
    flat() { const [A0, A1, B0, B1] = paint.now.t; pass('show', null, { W: water.now.t[0], H: relief.t[0], A0, A1, B0, B1, U: under.now.t[0], K, S, grain0, grain1, full: [canvas.width, canvas.height], shine: 0, only: 1 }); },
    lay(source) { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST); pass('copy', under.now, { A: t }); gl.deleteTexture(t); },
    /* remember the sheet as it is now, and go back to that */
    keep() { const [P0, P1, D0, D1] = paint.now.t; pass('copy', old.water, { A: water.now.t[0] }); pass('copy', old.under, { A: under.now.t[0] }); pass('less', old.paint, { P0, P1, D0, D1, B0: blank, B1: blank }); old.any = true; },
    back() { if (!old.any) return false; const [P0, P1, D0, D1] = old.paint.t; pass('copy', water.now, { A: old.water.t[0] }); pass('copy', under.now, { A: old.under.t[0] }); pass('less', paint.now, { P0, P1, D0, D1, B0: blank, B1: blank }); old.any = false; return true; },
    end() { gl.deleteVertexArray(quad); gl.deleteTexture(stamp); for (const [x, how] of mine) gl[how](x); },
    read(x, y) { const out = new Float32Array(4), r = {}; const get = (t, i) => { gl.bindFramebuffer(gl.FRAMEBUFFER, t.f); gl.readBuffer(gl.COLOR_ATTACHMENT0 + i); gl.readPixels(Math.floor(x * scale), Math.floor(m - 1 - y * scale), 1, 1, gl.RGBA, gl.FLOAT, out); return [...out]; }; [r.depth, r.damp, , r.mask] = get(water.now, 0); r.float = [...get(paint.now, 0), ...get(paint.now, 1)]; r.lies = [...get(paint.now, 2), ...get(paint.now, 3)]; return r; },
  };
  pass('paper', paper, { seed, scale }); pass('paper', relief, { seed, scale: canvas.width / wide }); sheet.clean(); return sheet;
}

/* How long one step takes here, in milliseconds for a million points. Software drawing needs thousands, a phone ten or so. */
function speed(canvas = document.createElement('canvas')) {
  canvas.width = canvas.height = 192; const s = Sheet(canvas, { wide: 192, high: 192 }); if (!s) return Infinity;
  const go = n => { for (let i = 0; i < n; i++) s.step({ mode: 1, x0: 90, y0: 90, x1: 100, y1: 100, size: 60, depth: 1, mix: [0, 0, 0, 0, 0, 0, 1, 0] }); s.wet(); }; go(2);
  let n = 2, ms = 0; for (; ; n *= 2) { const t = performance.now(); go(n); ms = performance.now() - t; if (ms > 12 || n >= 64) break; } s.end(); return ms / n / (192 * 192) * 1e6;
}
