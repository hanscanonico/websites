'use strict';
// The light of the air, after Hillaire (2020): how much passes, how much is scattered many times, and the dome as the eye sees it, each kept in a small picture.
// Lengths in kilometres. A light of strength 1 comes from the Sun; everything else is measured against it.
const HEAD = `#version 300 es
precision highp float; precision highp int; precision highp sampler3D; in vec2 uv; out vec4 color;
`, VERT = `#version 300 es
out vec2 uv; void main() { uv = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2); gl_Position = vec4(uv * 2. - 1., 0., 1.); }`;
const AIR = `
const float PI = 3.14159265358979, RG = 6360., RT = 6460.; uniform float uHaze, uOzone, uDust, uAir; // red, green and blue as light of 612, 545 and 445 nm, close to what a screen shows: the usual 680, 550, 440 make dusk purple
const vec3 RAY = vec3(8.84, 14.1, 31.64) * 1e-3, OZO = vec3(2.48, 1.7, .083) * 1e-3, ASH = vec3(.84, 1., 1.16) / 6.; const float MS = 3.996e-3, MA = 4.4e-3 * .35;
struct Air { vec3 ray; vec3 mie; vec3 out_; };
Air airAt(float h) { float a = exp(-h / 8.), m = exp(-h / 1.2) * uHaze, o = max(0., 1. - abs(h - 25.) / 15.) * uOzone; vec3 v = ASH * uDust * max(0., 1. - abs(h - 20.) / 6.); Air x; x.ray = RAY * a * uAir; x.mie = MS * m + v; x.out_ = x.ray + (MS + MA) * m + v * 1.03 + OZO * o; return x; } // the dust of volcanoes floats at 14 to 26 km
float ground(float r, float mu) { float d = r * r * (mu * mu - 1.) + RG * RG; if (d < 0. || mu > 0.) return -1.; float t = -r * mu - sqrt(d); return t > 0. ? t : -1.; }
vec2 uvTrans(float r, float mu) { float H = sqrt(RT * RT - RG * RG), rho = sqrt(max(0., r * r - RG * RG)), d = max(0., -r * mu + sqrt(max(0., r * r * (mu * mu - 1.) + RT * RT))), a = RT - r, b = rho + H; return vec2((d - a) / (b - a), rho / H); }
uniform sampler2D uTrans, uMulti;
vec3 transSoft(float r, float mu) { float horizon = -sqrt(max(0., 1. - RG * RG / (r * r))); return texture(uTrans, clamp(uvTrans(r, max(mu, horizon + 1e-4)), vec2(.5 / 256., .5 / 64.), vec2(1. - .5 / 256., 1. - .5 / 64.))).rgb * smoothstep(-.0046, .0046, mu - horizon); }
vec3 many(float r, float mu) { return 9.765625e-4 * texture(uMulti, vec2(clamp(mu * .5 + .5, .5 / 32., 1. - .5 / 32.), clamp((r - RG) / (RT - RG), .5 / 32., 1. - .5 / 32.))).rgb; }
float phaseR(float c) { return 3. / (16. * PI) * (1. + c * c); }
float phaseM(float c, float g) { float g2 = g * g; return 3. / (8. * PI) * (1. - g2) * (1. + c * c) / ((2. + g2) * pow(max(1e-4, 1. + g2 - 2. * g * c), 1.5)); }
vec3 dome(vec3 ro, vec3 rd, vec3 sun, int N) {
  float r0 = length(ro), mu = dot(ro, rd) / r0, tg = ground(r0, mu), te = -r0 * mu + sqrt(max(0., r0 * r0 * (mu * mu - 1.) + RT * RT)), tm = tg > 0. ? tg : te, c = dot(rd, sun), pr = phaseR(c), pm = phaseM(c, .78); vec3 L = vec3(0.), T = vec3(1.); float last = 0.;
  for (int i = 0; i < N; i++) { float f = (float(i) + .5) / float(N), t1 = tm * pow((float(i) + 1.) / float(N), 1.6), t = tm * pow(f, 1.6), dt = t1 - last; last = t1; vec3 p = ro + rd * t; float r = length(p), h = r - RG, ms = dot(p, sun) / r; Air a = airAt(h); vec3 step_ = exp(-a.out_ * dt), S = transSoft(r, ms) * (a.ray * pr + a.mie * pm) + many(r, ms) * (a.ray + a.mie); L += T * (S - S * step_) / max(a.out_, 1e-7); T *= step_; }
  if (tg > 0.) { vec3 p = ro + rd * tm; float ms = dot(normalize(p), sun); L += T * transSoft(RG + .001, ms) * max(0., ms) * .12 / PI; } return L;
}`;
const TRANS = HEAD + AIR + `
void main() { float H = sqrt(RT * RT - RG * RG), rho = H * (uv.y * 64. - .5) / 63., r = sqrt(max(0., rho * rho) + RG * RG), a = RT - r, b = rho + H, d = a + (uv.x * 256. - .5) / 255. * (b - a), mu = d <= 0. ? 1. : clamp((H * H - rho * rho - d * d) / (2. * r * d), -1., 1.); vec3 s = vec3(0.); const int N = 60; for (int i = 0; i < N; i++) { float t = d * (float(i) + .5) / float(N), q = sqrt(r * r + t * t + 2. * r * mu * t); s += airAt(q - RG).out_ * d / float(N); } color = vec4(exp(-s), 1.); }`;
const MULTI = HEAD + AIR + `
void main() { float ms = clamp((uv.x * 32. - .5) / 31. * 2. - 1., -1., 1.), r = RG + clamp((uv.y * 32. - .5) / 31., .001, .999) * (RT - RG); vec3 ro = vec3(0., r, 0.), sun = vec3(sqrt(1. - ms * ms), ms, 0.), L2 = vec3(0.), F = vec3(0.); const int A = 8;
  for (int i = 0; i < A; i++) for (int j = 0; j < A; j++) { float th = PI * 2. * (float(i) + .5) / float(A), cz = 1. - 2. * (float(j) + .5) / float(A), sz = sqrt(1. - cz * cz); vec3 rd = vec3(sz * cos(th), cz, sz * sin(th)); float tg = ground(r, cz), tm = tg > 0. ? tg : -r * cz + sqrt(max(0., r * r * (cz * cz - 1.) + RT * RT)); vec3 T = vec3(1.), L = vec3(0.), f = vec3(0.); const int N = 20;
    for (int k = 0; k < N; k++) { float t = tm * (float(k) + .3) / float(N), dt = tm / float(N); vec3 p = ro + rd * t; float q = length(p); Air a = airAt(q - RG); vec3 s = a.ray + a.mie, step_ = exp(-a.out_ * dt), S = s * transSoft(q, dot(p, sun) / q) / (4. * PI); L += T * (S - S * step_) / max(a.out_, 1e-7); f += T * (s - s * step_) / max(a.out_, 1e-7); T *= step_; }
    if (tg > 0.) { vec3 p = ro + rd * tm; float m = dot(normalize(p), sun); L += T * transSoft(RG + .001, m) * max(0., m) * .3 / PI; } L2 += L / 64.; F += f / 64.; }
  color = vec4(L2 / (1. - F) * 1024., 1.); }`;
/** the dome: across, the angle from the light; upwards, the height, finer near the horizon */
const VIEW = HEAD + AIR + `uniform float uSunUp, uAlt;
void main() { float r = RG + uAlt, az = (uv.x * 192. - .5) / 191. * PI, v = (uv.y * 128. - .5) / 127. * 2. - 1., el = sign(v) * v * v * PI * .5; vec3 rd = vec3(cos(el) * cos(az), sin(el), cos(el) * sin(az)), sun = vec3(cos(uSunUp), sin(uSunUp), 0.); color = vec4(min(dome(vec3(0., r, 0.), rd, sun, 40) * 4096., 6e4), 1.); }`;

/** the same light, worked out here for one height: what reaches the clouds and the ground from a body `el` degrees high */
function sunlight(h, el, air) {
  const RG = 6360, r = RG + h, mu = Math.sin(el * RAD), s = [0, 0, 0], dip = Math.acos(RG / r) / RAD; if (el < -dip - .27) return [0, 0, 0]; const d = -r * mu + Math.sqrt(Math.max(0, r * r * (mu * mu - 1) + 6460 ** 2)), N = 90;
  for (let i = 0; i < N; i++) { const t = d * ((i + .5) / N) ** 1.7, dt = d * (((i + 1) / N) ** 1.7 - (i / N) ** 1.7), q = Math.max(0, Math.sqrt(r * r + t * t + 2 * r * mu * t) - RG), a = Math.exp(-q / 8), m = Math.exp(-q / 1.2) * air.haze, o = Math.max(0, 1 - Math.abs(q - 25) / 15) * (air.ozone ?? 1), v = (air.dust || 0) * Math.max(0, 1 - Math.abs(q - 20) / 6) / 6; for (let k = 0; k < 3; k++) s[k] += ([8.84, 14.1, 31.64][k] * 1e-3 * a * (air.air ?? 1) + 5.536e-3 * m + [2.48, 1.7, .083][k] * 1e-3 * o + v * [.84, 1, 1.16][k]) * dt; }
  const edge = Math.max(0, Math.min(1, (el + dip + .27) / .54)); return s.map(v => Math.exp(-v) * edge);
}
