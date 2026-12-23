'use strict';
// Noise that repeats, kept in blocks: billows (large) and crumbs (small)
const NOISE = HEAD + `uniform float uZ, uN; uniform int uKind;
uvec3 mixUp(uvec3 v) { v = v * 1664525u + 1013904223u; v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y; v ^= v >> 16u; v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y; return v; }
vec3 h3(ivec3 c, int n) { c = ((c % n) + n) % n; return vec3(mixUp(uvec3(c) + uvec3(n * 131))) / 4294967295.; }
float cells(vec3 p, int n) { p *= float(n); ivec3 c = ivec3(floor(p)); vec3 f = fract(p); float d = 1.; for (int x = -1; x < 2; x++) for (int y = -1; y < 2; y++) for (int z = -1; z < 2; z++) { vec3 o = vec3(x, y, z), q = o + h3(c + ivec3(x, y, z), n) - f; d = min(d, dot(q, q)); } return 1. - sqrt(d); }
float grad(ivec3 c, vec3 f, int n) { return dot(h3(c, n) * 2. - 1., f); }
float perlin(vec3 p, int n) { p *= float(n); ivec3 c = ivec3(floor(p)); vec3 f = fract(p), u = f * f * f * (f * (f * 6. - 15.) + 10.); float v[8]; for (int i = 0; i < 8; i++) { ivec3 o = ivec3(i & 1, i >> 1 & 1, i >> 2); v[i] = grad(c + o, f - vec3(o), n); } return mix(mix(mix(v[0], v[1], u.x), mix(v[2], v[3], u.x), u.y), mix(mix(v[4], v[5], u.x), mix(v[6], v[7], u.x), u.y), u.z); }
void main() { vec3 p = vec3(uv, (uZ + .5) / uN); if (uKind == 0) { float f = 0., a = .5; for (int i = 0, n = 4; i < 5; i++, n *= 2, a *= .5) f += a * perlin(p, n); f = clamp(f * .9 + .5, 0., 1.); color = vec4(cells(p, 3) * .6 + cells(p, 6) * .28 + cells(p, 12) * .12, cells(p, 6) * .6 + cells(p, 12) * .4, f, cells(p, 8) * .55 + cells(p, 16) * .3 + cells(p, 24) * .15); } else color = vec4(cells(p, 4) * .55 + cells(p, 8) * .3 + cells(p, 16) * .15, cells(p, 5), perlin(p, 5) * .5 + .5, 1.); }`;

const LOOK = `uniform vec3 uRight, uUp, uFwd; uniform vec2 uTan; vec3 ray(vec2 uv) { vec2 q = (uv * 2. - 1.) * uTan; return normalize(uFwd + uRight * q.x + uUp * q.y); }
uniform sampler2D uView, uViewM; uniform vec3 uSun, uMoon; uniform float uSunK, uMoonK, uEye, uGround; uniform vec3 uNight, uRim; uniform float uPre;
vec3 domeOf(sampler2D V, vec3 d, vec3 s) { float el = asin(clamp(d.y, -1., 1.)), v = sign(el) * sqrt(abs(el) / (PI * .5)) * .5 + .5; vec2 a = normalize(d.xz + 1e-6), b = normalize(s.xz + 1e-6); float az = acos(clamp(dot(a, b), -1., 1.)); return texture(V, vec2((az / PI * 191. + .5) / 192., (v * 127. + .5) / 128.)).rgb * 2.44140625e-4; }
/** the light of the empty sky: Sun, Moon, and the faint glow of the night */
vec3 domeAt(vec3 d) { vec3 L = domeOf(uView, d, uSun) * uSunK; if (uMoonK > 0.) L += domeOf(uViewM, d, uMoon) * uMoonK; return L + (uNight + uRim * exp(-max(0., d.y) * 7.)) * smoothstep(-.12, .02, d.y); }
/** where a ray from the eye crosses a shell h km above the sea: near and far */
vec2 shells(float mu, float h) { float r = RG + uEye, R = RG + h, q = r * r * (mu * mu - 1.) + R * R; if (q < 0.) return vec2(-1.); q = sqrt(q); return vec2(-r * mu - q, -r * mu + q); }
float cut(float v, float a, float b) { return clamp((v - a) / (b - a), 0., 1.); }
float hg(float c, float g) { float g2 = g * g; return (1. - g2) / (4. * PI * pow(max(1e-4, 1. + g2 - 2. * g * c), 1.5)); }
uniform sampler2D uLandA, uLandB; uniform vec4 uLandBox; uniform float uHasLand;
/** which cell of the picture of the land a ray meets; x < 0 when it meets the sky */
ivec2 landCell(vec3 d) { if (uHasLand < .5) return ivec2(-1); float el = asin(clamp(d.y, -1., 1.)) * 57.295779, az = atan(d.x, -d.z) * 57.295779, u = mod(az - uLandBox.z, 360.) / (uLandBox.w - uLandBox.z), v = (el - uLandBox.x) / (uLandBox.y - uLandBox.x); if (u >= 1. || v >= 1.) return ivec2(-1); ivec2 s = textureSize(uLandA, 0); return ivec2(int(u * float(s.x)), int(clamp(v, 0., 1.) * float(s.y))); }
float landFar(vec3 d) { ivec2 c = landCell(d); if (c.x < 0) return -1.; float k = texelFetch(uLandA, c, 0).x; return k > 0. ? k : -1.; }`;

/** the lowest storey of clouds, heaped or in a layer: walked through at a coarse size, many times over, a little differently each time */
const LOW = HEAD + AIR + LOOK + `uniform sampler3D uShape, uCrumb; uniform sampler2D uMap; uniform float uCover, uBase, uTop, uLayer, uThick, uSeed, uAge; uniform vec2 uDrift; uniform vec3 uAbove, uBelow, uKey, uKeyLow;
float body(vec3 p, float h, bool fine) {
  float f = (h - uBase) / (uTop - uBase); if (f <= 0. || f >= 1.) return 0.; vec2 q = p.xz - uDrift; float m = textureLod(uMap, q / 40., 0.).r, c = cut(m, 1. - uCover, 1. - uCover + mix(.5, .3, uLayer)); if (c <= 0.) return 0.; float near_ = textureLod(uMap, q / 40., 4.5).r, roof = mix(.32, 1., cut(near_, .8 - uCover, 1.2 - uCover)); // a small cloud stays low
  // a heap: flat below, round above, with a skin of billows; a layer: a sheet that is thicker here and thinner there
  float s = textureLod(uShape, vec3(q.x, h * .92 + uAge, q.y) / mix(3.1, 7., uLayer), 0.).r - .475, s2 = textureLod(uShape, vec3(q.y, h - uAge, q.x) / mix(2.1, 2.6, uLayer) + .37, 0.).a - .475, n = (s * .72 + s2 * .4) * 8., grow = smoothstep(0., .32, f / roof);
  float F = mix(c * (.88 + .12 * grow) - pow(f / roof, 2.3) * .92 + n * mix(.03, .2, grow), c * .9 + n * .15 - abs(f - .42) * .8, uLayer); if (F <= 0.) return 0.;
  float d = cut(F, 0., mix(.2, .5, uLayer)); vec3 w = vec3(q.x, h, q.y); if (fine) { float e = textureLod(uCrumb, w / 1.45 + s * .3, 0.).r * .45 + textureLod(uCrumb, w.zxy / .52 + .3, 0.).r * .33 + textureLod(uCrumb, w.yzx / .17 + .7, 0.).r * .22; d = cut(d, (1. - e) * mix(1.05, .5, uLayer) * (1. - d * .5) * smoothstep(0., .1, f + uLayer), 1.); }
  return min(1., d * 2.8) * smoothstep(0., mix(.035, .2, uLayer), f) * uThick * mix(.55, 1., clamp(f * 2.2, 0., 1.));
}
float dither(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715))) + uSeed * .61803398875); }
float dither2(vec2 p, float j) { return fract(52.9829189 * fract(dot(p.yx + 17.3 * (j + 1.), vec2(.06711056, .00583715))) + uSeed * .7548776662 + j * .5698402910); }
void main() {
  vec3 d = ray(uv); color = vec4(0., 0., 0., 1.); if (uCover < .01) return; float far_ = landFar(d); vec2 lo = shells(d.y, uBase), hi = shells(d.y, uTop); float a, b;
  if (uEye < uBase) { if (d.y < .004 && far_ < 0.) return; a = lo.y; b = hi.y; } else if (uEye > uTop) { if (hi.x < 0.) return; a = hi.x; b = lo.x > 0. ? lo.x : hi.y; } else { a = 0.; b = lo.x > 0. ? lo.x : hi.y; }
  if (far_ > 0.) b = min(b, far_); if (a > 100. || b <= a) return; b = min(b, a + 15.);
  const int N = 80; float dt = (b - a) / float(N), t = a + dt * dither(gl_FragCoord.xy), T = 1., far = 0., w = 0.; vec3 L = vec3(0.); float c = dot(d, uKey); vec3 o = vec3(0., RG + uEye, 0.);
  for (int i = 0; i < N; i++) { vec3 p = o + d * t; float h = length(p) - RG, k = body(p, h, true);
    if (k > .001) { float tau = 0., s = .025; for (int j = 0; j < 6; j++) { float g = s * dither2(gl_FragCoord.xy, float(j)); vec3 q = p + uKey * (s + g * .5); float hh = length(q) - RG; tau += body(q, hh, j < 2) * s; s *= 1.95; }
      float f = cut(h, uBase, uTop), glow = 0., e = 1., g = .82, x = 1.; for (int n = 0; n < 4; n++) { glow += e * exp(-tau * x) * mix(hg(c, g), hg(c, -.28 * e), .32); e *= .56; g *= .5; x *= .36; }
      vec3 S = uKeyLow * glow * (1. - .5 * exp(-k * .12)) * 1.75 + mix(uBelow, uAbove, .16 + .84 * f) * .95; float step_ = exp(-k * dt); L += T * S * (1. - step_); far += T * (1. - step_) * t; w += T * (1. - step_); T *= step_; if (T < .012) break; }
    t += dt; }
  if (w > 0.) { far /= w; vec3 A = exp(-far * (RAY * uAir * .75 + (MS + MA) * uHaze * .8)); L = L * A + domeAt(normalize(vec3(d.x, max(d.y, .02), d.z))) * (1. - A) * (1. - T); } color = vec4(min(L * uPre, 6e4), T);
}`;
const FOLD = HEAD + `uniform sampler2D uNew, uOld; uniform float uKeep; void main() { color = mix(texture(uNew, uv), texture(uOld, uv), uKeep); }`;
