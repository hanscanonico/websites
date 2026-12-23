'use strict';
// From light to picture: the films, papers and chips of each decade, and the camera's own window
const METER = HEAD + `uniform sampler2D uPic; void main() { float s = 0., w = 0.; for (int j = 0; j < 14; j++) for (int i = 0; i < 20; i++) { vec2 p = (vec2(i, j) + .5) / vec2(20., 14.); float k = 1.15 - .6 * length(p - .5), l = dot(textureLod(uPic, p, 5.).rgb, vec3(.2126, .7152, .0722)); s += k * clamp(log2(max(l, 1e-9)), -14., 3.); w += k; } float top = 24. * exp2(s / w), g = 0.; for (int j = 0; j < 14; j++) for (int i = 0; i < 20; i++) { vec2 p = (vec2(i, j) + .5) / vec2(20., 14.); float k = 1.15 - .6 * length(p - .5), l = min(top, dot(textureLod(uPic, p, 5.).rgb, vec3(.2126, .7152, .0722))); g += k * l * l * l; } color = vec4(s / w, pow(g / w, 1. / 3.), 0., 1.); }`;
const FILM = HEAD + `uniform sampler2D uPic, uGrainTex; uniform vec2 uSizeF; uniform float uExpo, uGrain, uGrainPx, uVig, uSoft, uBloom, uSat, uSharp, uMono, uSeedF, uChroma, uClip; uniform vec3 uFilter, uSlope, uShift, uLo, uHi, uHalo;
/** a wide, smooth blur read from a small copy of the picture */
vec3 wide(int k) { vec2 s = vec2(textureSize(uPic, k)), p = uv * s - .5, i = floor(p), f = p - i, a = 1. - f, w0 = a * a * a / 6., w1 = (4. - 6. * f * f + 3. * f * f * f) / 6., w3 = f * f * f / 6., w2 = 1. - w0 - w1 - w3, g0 = w0 + w1, g1 = w2 + w3, h0 = (i - .5 + w1 / g0) / s, h1 = (i + 1.5 + w3 / g1) / s; float l = float(k); return textureLod(uPic, h0, l).rgb * g0.x * g0.y + textureLod(uPic, vec2(h1.x, h0.y), l).rgb * g1.x * g0.y + textureLod(uPic, vec2(h0.x, h1.y), l).rgb * g0.x * g1.y + textureLod(uPic, h1, l).rgb * g1.x * g1.y; }
float rnd(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233)) + uSeedF) * 43758.5453); }
void main() {
  float lod = log2(max(1., uSoft)); vec3 c = textureLod(uPic, uv, lod).rgb; vec2 px = 1. / uSizeF;
  if (uSharp > 0.) { vec3 m = (textureLod(uPic, uv + px * vec2(1.6, 0.), 1.).rgb + textureLod(uPic, uv - px * vec2(1.6, 0.), 1.).rgb + textureLod(uPic, uv + px * vec2(0., 1.6), 1.).rgb + textureLod(uPic, uv - px * vec2(0., 1.6), 1.).rgb) * .25; vec3 k = log2(max(c, 1e-6)) - log2(max(m, 1e-6)); c *= exp2(clamp(k, -.6, .6) * uSharp); }
  if (uBloom > 0.) c = mix(c, (wide(3) * .36 + wide(4) * .26 + wide(5) * .2 + wide(6) * .12 + wide(7) * .06) * uHalo, uBloom);
  vec2 q = uv - .5; c *= uExpo * mix(1., pow(1. / (1. + dot(q, q) * 1.1), 2.), uVig);
  float l = dot(c, vec3(.2126, .7152, .0722)); c = max(vec3(0.), l + (c - l) * uSat) + l * .045; if (uMono > .5) c = vec3(dot(c, uFilter));
  vec3 x = log2(max(c, 1e-7) / .18), y = 1. / (1. + exp(-uSlope * (x - uShift))); if (uClip > 0.) y = mix(y, clamp(c * 2.2, 0., 1.), uClip); vec2 gp = gl_FragCoord.xy / uGrainPx; vec3 n = vec3(texture(uGrainTex, gp / 256. + uSeedF).r); if (uChroma > 0.) n = mix(n, vec3(texture(uGrainTex, gp / 256. + .31).r, texture(uGrainTex, gp / 256. + .57).r, texture(uGrainTex, gp / 256. + .83).r), uChroma); y += (n - .5) * uGrain * (.35 + 2.6 * y * (1. - y));
  c = uLo + (uHi - uLo) * clamp(y, 0., 1.); c += (rnd(gl_FragCoord.xy) - .5) / 255.; color = vec4(c, 1.);
}`;
/** what each decade's pictures looked like. shape: width to height of the picture itself */
const DECADES = {
  1940: { name: 'black and white print', shape: 3 / 2, push: .58, mono: 1, filter: [.72, .3, -.02], sat: 1, slope: [1.12, 1.12, 1.12], shift: [.42, .42, .42], lo: [.075, .068, .058], hi: [.945, .93, .89], grain: .11, grainPx: 1.3, soft: 1.15, bloom: .05, halo: [1, 1, 1], vig: .75 },
  1950: { name: 'colour slide', shape: 3 / 2, push: .8, sat: 1.34, slope: [1.22, 1.2, 1.16], shift: [.12, .2, .16], lo: [.018, .014, .02], hi: [.99, .975, .94], grain: .045, grainPx: 1.1, soft: 1, bloom: .05, halo: [1, .5, .25], vig: .8 },
  1960: { name: 'square colour print', shape: 1, sat: 1.05, slope: [1, .97, .9], shift: [.0, .12, .14], lo: [.105, .078, .085], hi: [.97, .94, .875], grain: .075, grainPx: 1.35, soft: 1.35, bloom: .08, halo: [1, .55, .3], vig: .9 },
  1970: { name: 'instant picture', shape: .98, sat: .92, slope: [.88, .84, .74], shift: [.0, -.1, .06], lo: [.095, .105, .115], hi: [.965, .945, .84], grain: .035, grainPx: 2.2, soft: 1.8, bloom: .16, halo: [1, .8, .55], vig: 1.25 },
  1980: { name: 'small colour print with the date on it', shape: 3 / 2, sat: 1.04, slope: [1.02, 1, .95], shift: [-.12, .06, .14], lo: [.075, .05, .062], hi: [.985, .965, .91], grain: .075, grainPx: 1.2, soft: 1.15, bloom: .07, halo: [1, .5, .25], vig: .85 },
  1990: { name: 'panorama print', shape: 2.55, sat: 1.1, slope: [1.1, 1.1, 1.06], shift: [-.04, .02, .04], lo: [.035, .032, .042], hi: [.99, .985, .965], grain: .045, grainPx: 1.1, soft: 1, bloom: .05, halo: [1, .5, .25], vig: .7 },
  2000: { name: 'digital snapshot', shape: 4 / 3, sat: 1.12, slope: [1.3, 1.3, 1.3], shift: [.02, .02, -.02], lo: [.0, .0, .012], hi: [1, 1, 1], grain: .05, grainPx: 1.7, chroma: .8, soft: 1.3, sharp: .8, bloom: .03, halo: [.9, .8, 1], vig: .45, clip: .2 },
  2010: { name: 'phone picture', shape: 4 / 3, sat: 1.16, slope: [1, 1, 1], shift: [-.1, -.1, -.12], lo: [.008, .008, .014], hi: [1, 1, 1], grain: .012, grainPx: 1, soft: 1, sharp: .45, bloom: .02, halo: [1, 1, 1], vig: .15, clip: .15 },
};
/** how the camera's own window shows things, and the small pictures that should be compared with each other */
const EYE = { shape: 3 / 2, sat: 1.1, slope: [1.06, 1.06, 1.06], shift: [.3, .3, .3], lo: [.004, .004, .008], hi: [1, 1, 1], grain: 0, grainPx: 1, soft: 1, bloom: .05, halo: [1, .88, .76], vig: .25, clip: .1 }, PLAIN = EYE;
const decadeOf = year => Math.max(1940, Math.min(2010, Math.floor(year / 10) * 10));
