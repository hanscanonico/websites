// Tablut, played by a program against itself under two readings of one word.
//
//   cc -O3 -o tablut tablut.c -lm
//   ./tablut perft <rules> <depth>                       count positions, to compare with other programs
//   ./tablut check <rules> <games>                      random games, to test the program itself
//   ./tablut dump  <rules> <weights> <games>             positions with their value, to compare with tablut.js
//   ./tablut learn <rules> <weights-out> <games> <seed>  start from nothing and learn from its own games
//   ./tablut play  <rules> <weights> <depth M> <depth S> <games> <seed>
//
// The numbers on the page: `learn ah w 1200 5` and `learn h w 1200 5`, then for every pair of depths four runs of `play … 250 <seed>`
// with the seeds 1000, 2000, 3000 and 4000 plus 10 times the Muscovites' depth plus the other side's. The other rules: `learn <rules> w 400 11`,
// then `play … 3 3 250` with seeds 41 and 42 and `play … 4 4 250` with seeds 61 and 62.
//
// <rules> is a word of letters. Without any, the king is taken by four men in the open ("except the king").
//   a  the king too is taken between two men ("also the king")
//   h  the empty castle helps to take a man, as Linnaeus's rule 14 says
//   p  men may pass over the empty castle       b  the king may go back into it
//   u  the king takes no part in captures       s  the Swedes move first
// In every version: four men take the king in the castle and three beside it; he wins on any edge square;
// the Muscovites also win by shutting in the king and all his men; nobody may bring the same position back a third time.
#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <math.h>
#include <time.h>

enum { E, M, S, K, W };
#define N 121
#define AT(r, c) (((r) + 1) * 11 + (c) + 1)
#define CASTLE AT(4, 4)
#define WIN 30000
static const int D[4] = {1, 11, -1, -11};

static struct { int also, hostile, pass, back, armed, swedes; } R;
static uint8_t EDGE[N], CLS[N], NEAR[N];
static uint64_t Z[4][N], ZS;

// What the program looks at. Every weight is a whole number, 400 to the unit of log-odds that the Swedes win,
// and is learned from its own games, one set for each version of the rules.
//  0 Muscovite, 15 Swede, 30 king on each kind of square   45 always   46 Swedes to move
// 47 one, two, three open roads to the edge (Muscovites to move)   50 the king 2, 3, 4, 5 moves from it, or shut off   55 the same, Swedes to move
// 60 one, two, three men beside him in or by the castle   63 the same in the open   66 a man beside him and nothing opposite   67 the same, Swedes to move
// 68 each square he can go to   69 each pair of Muscovites touching at a corner
#define F 70
static int w[F];
typedef struct { uint8_t b[N]; int side, king, nm, ns, v; uint64_t key; } Pos; // side 0 Muscovites, 1 Swedes
typedef struct { int from, to, n, cap[4], king, v; uint64_t key; } Undo;

static const int X[4] = {10, 12, -10, -12};
static uint64_t rng = 88172645463325252ull;
static uint64_t rnd(void) { rng ^= rng << 13; rng ^= rng >> 7; rng ^= rng << 17; return rng * 2685821657736338717ull; }
static double unit(void) { return (rnd() >> 11) / 9007199254740992.0; }

static void setup(const char *w) {
  memset(&R, 0, sizeof R); R.armed = 1;
  for (; *w; w++) switch (*w) { case 'a': R.also = 1; break; case 'h': R.hostile = 1; break; case 'p': R.pass = 1; break; case 'b': R.back = 1; break; case 'u': R.armed = 0; break; case 's': R.swedes = 1; break; }
  for (int r = 0; r < 9; r++) for (int c = 0; c < 9; c++) {
    int x = r < 8 - r ? r : 8 - r, y = c < 8 - c ? c : 8 - c, a = x < y ? x : y, b = x < y ? y : x;
    CLS[AT(r, c)] = b * (b + 1) / 2 + a; EDGE[AT(r, c)] = a == 0; NEAR[AT(r, c)] = abs(r - 4) + abs(c - 4) == 1;
  }
  uint64_t keep = rng; rng = 0x9E3779B97F4A7C15ull; for (int i = 0; i < 4; i++) for (int j = 0; j < N; j++) Z[i][j] = rnd(); ZS = rnd(); rng = keep;
}
static int corners(const Pos *p, int q) { int n = 0; for (int d = 0; d < 4; d++) n += p->b[q + X[d]] == M; return n; }
static int worth(const Pos *p, int x, int q) { return x == M ? w[CLS[q]] + w[69] * corners(p, q) : w[(x - 1) * 15 + CLS[q]]; } // of a man on q, given the others
static void start(Pos *p) {
  memset(p, 0, sizeof *p); for (int i = 0; i < N; i++) p->b[i] = W;
  for (int r = 0; r < 9; r++) for (int c = 0; c < 9; c++) p->b[AT(r, c)] = E;
  for (int i = 3; i <= 5; i++) p->b[AT(0, i)] = p->b[AT(8, i)] = p->b[AT(i, 0)] = p->b[AT(i, 8)] = M;
  p->b[AT(1, 4)] = p->b[AT(7, 4)] = p->b[AT(4, 1)] = p->b[AT(4, 7)] = M;
  for (int d = 0; d < 4; d++) p->b[CASTLE + D[d]] = p->b[CASTLE + 2 * D[d]] = S;
  p->b[CASTLE] = K; p->king = CASTLE; p->nm = 16; p->ns = 8; p->side = R.swedes;
  for (int i = 0; i < N; i++) if (p->b[i] && p->b[i] < W) p->key ^= Z[p->b[i]][i]; if (p->side) p->key ^= ZS;
  for (int i = 12; i < 109; i++) { int x = p->b[i]; if (x == E || x == W) continue; p->b[i] = E; p->v += worth(p, x, i); p->b[i] = x; } // each pair is counted twice, here and nowhere else
  for (int i = 12; i < 109; i++) if (p->b[i] == M) p->v -= w[69] * (p->b[i + 10] == M) + w[69] * (p->b[i + 12] == M);
}

// How many Muscovites stand beside the king?
static int beside(const Pos *p) { int n = 0; for (int d = 0; d < 4; d++) n += p->b[p->king + D[d]] == M; return n; }
// A Muscovite has just come to stand beside the king, in direction d from him. Is he taken?
static int taken(const Pos *p, int d) {
  int k = p->king; if (k == CASTLE) return beside(p) == 4; if (NEAR[k]) return beside(p) == 3;
  return R.also ? p->b[k + D[d]] == M && p->b[k - D[d]] == M : beside(p) == 4;
}
// Returns 0, 1 if the king is out, 2 if he is taken.
static int make(Pos *p, int from, int to, Undo *u) {
  int me = p->b[from], res = 0; u->from = from; u->to = to; u->n = 0; u->king = p->king; u->key = p->key; u->v = p->v;
  p->b[from] = E; p->v += worth(p, me, to) - worth(p, me, from); p->b[to] = me; p->key ^= Z[me][from] ^ Z[me][to];
  if (me == K) { p->king = to; if (EDGE[to]) res = 1; }
  if (!res) for (int d = 0; d < 4; d++) {
    int q = to + D[d], x = p->b[q], r, y; if (x == E || x == W) continue; r = q + D[d];
    if (!p->side) {
      if (x == S) { y = p->b[r]; if (y == M || (r == CASTLE && (y == E ? R.hostile : y == K && beside(p) == 3))) goto take; }
      else if (x == K && taken(p, (d + 2) & 3)) res = 2;
    } else if (x == M && (me != K || R.armed)) { y = p->b[r]; if (y == S || (y == K && R.armed) || (r == CASTLE && y == E && R.hostile)) goto take; }
    continue;
    take: p->b[q] = E; p->v -= worth(p, x, q); p->key ^= Z[x][q]; u->cap[u->n++] = q; if (x == M) p->nm--; else p->ns--;
  }
  p->side ^= 1; p->key ^= ZS; return res;
}
static void undo(Pos *p, const Undo *u) {
  p->side ^= 1; p->b[u->from] = p->b[u->to]; p->b[u->to] = E; p->king = u->king; p->key = u->key; p->v = u->v;
  for (int i = 0; i < u->n; i++) { p->b[u->cap[i]] = p->side ? M : S; if (p->side) p->nm++; else p->ns++; }
}
typedef struct { uint8_t from, to; } Move;
static int moves(const Pos *p, Move *m) {
  int n = 0; for (int f = 12; f < 109; f++) { int x = p->b[f]; if (x == E || x == W || (x == M) == p->side) continue;
    for (int d = 0; d < 4; d++) for (int t = f + D[d]; p->b[t] == E; t += D[d]) { if (t == CASTLE) { if (x == K && R.back) m[n++] = (Move){f, t}; if (!R.pass) break; continue; } m[n++] = (Move){f, t}; } }
  return n;
}
// Shut in: neither the king nor any of his men can get to the edge through empty squares.
static int shut(const Pos *p) {
  uint8_t seen[N] = {0}; int st[N], n = 0; for (int i = 12; i < 109; i++) if (p->b[i] == S || p->b[i] == K) { st[n++] = i; seen[i] = 1; }
  while (n) { int q = st[--n]; if (EDGE[q]) return 0; for (int d = 0; d < 4; d++) { int t = q + D[d]; if (!seen[t] && p->b[t] == E) { seen[t] = 1; st[n++] = t; } } } return 1;
}

/* ---- reading a position ---- */
static int lines(const Pos *p) { int n = 0; for (int d = 0; d < 4; d++) { int t = p->king + D[d]; while (p->b[t] == E && (t != CASTLE || R.pass)) t += D[d]; if (p->b[t] == W) n++; } return n; }
static int reach(const Pos *p, int q, int not) { for (int d = 0; d < 4; d++) { if (d == not) continue; int t = q + D[d]; while (p->b[t] == E && (t != CASTLE || R.pass)) t += D[d]; if (p->b[t] == M) return 1; } return 0; }
// Muscovites to move: can they take the king at once?
static int falls(const Pos *p) {
  int k = p->king, need = k == CASTLE ? 4 : NEAR[k] ? 3 : 4;
  if (k != CASTLE && !NEAR[k] && R.also) { for (int d = 0; d < 4; d++) if (p->b[k + D[d]] == M && p->b[k - D[d]] == E && reach(p, k - D[d], d)) return 1; return 0; }
  if (beside(p) != need - 1) return 0;
  for (int d = 0; d < 4; d++) { int q = k + D[d]; if (p->b[q] == E && q != CASTLE) return reach(p, q, (d + 2) & 3); } return 0;
}
// How many moves the king is from the edge if nobody else moves: 2 to 5, or 6 if there is no way. Only asked when no road is open.
static int far(const Pos *p) {
  uint8_t seen[N] = {0}; int q[N], way[N], h = 0, t = 0; q[t] = p->king; way[t++] = -1; seen[p->king] = 1;
  while (h < t) { int s = q[h], k = seen[s], from = way[h++];
    for (int d = 0; d < 4; d++) { if (from >= 0 && !((d ^ from) & 1)) continue; for (int x = s + D[d]; p->b[x] == E && (x != CASTLE || R.pass); x += D[d]) { if (x == CASTLE && !R.back) continue; if (seen[x]) continue; if (EDGE[x]) return k > 5 ? 5 : k; seen[x] = k + 1; q[t] = x; way[t++] = d; } } }
  return 6;
}
typedef struct { int n; uint8_t i[8]; int16_t v[8]; } Feat; // all but the men on their squares
#define ADD(k, x) (f->i[f->n] = (k), f->v[f->n++] = (x))
static void look(const Pos *p, Feat *f) {
  int s = p->side, k = p->king, l = 0, go = 0, a = 0, axes = 0, open = k != CASTLE && !NEAR[k]; f->n = 0; ADD(45, 1); if (s) ADD(46, 1);
  for (int d = 0; d < 4; d++) { int t = k + D[d]; if (p->b[t] == M) { a++; axes += p->b[k - D[d]] == E; } while (p->b[t] == E && (t != CASTLE || R.pass)) { t += D[d]; go++; } l += p->b[t] == W; }
  if (l && !s) ADD(47 + (l > 2 ? 2 : l - 1), 1); else if (!l) ADD(50 + 5 * s + far(p) - 2, 1);
  if (a) ADD(60 + 3 * open + (a > 3 ? 3 : a) - 1, 1); if (open && axes) ADD(66 + s, axes); ADD(68, go);
}
static int noise = 0; static uint64_t salt = 1;
static int judge(const Pos *p, int ply) { // from the side of whoever is to move
  Feat f; look(p, &f); int v = p->v; for (int i = 0; i < f.n; i++) { if (f.i[i] == 59 && shut(p)) return -(WIN - ply); v += w[f.i[i]] * f.v[i]; }
  if (noise) { uint64_t h = (p->key ^ salt) * 0x9E3779B97F4A7C15ull; v += ((int)((h >> 40) & 1023) - 512) * noise / 512; }
  if (v > 20000) v = 20000; if (v < -20000) v = -20000; return p->side ? v : -v;
}

/* ---- search ---- */
typedef struct { uint64_t key; int16_t v; uint8_t d, how, from, to; } Entry;
#define TB (1 << 19)
static Entry *tt; static int hist[2][N][N]; static uint64_t past[512]; static int npast, fresh; static long nodes; // fresh: the first position since a man was last taken
static int again(uint64_t k) { int n = 0; for (int i = npast - 1; i >= fresh; i--) n += past[i] == k; return n; }
static int search(Pos *p, int depth, int a, int b, int ply, Move *best) {
  nodes++;
  if (p->side) { if (lines(p)) { if (!best) return WIN - ply - 1; } } else if (falls(p) && !best) return WIN - ply - 1;
  if (!depth) return judge(p, ply);
  Entry *e = &tt[p->key & (TB - 1)]; int from = 0, to = 0, a0 = a;
  if (e->key == p->key) { from = e->from; to = e->to; if (!best && e->d >= depth && abs(e->v) < WIN - 300 && (e->how == 0 || (e->how == 1 ? e->v >= b : e->v <= a))) return e->v; }
  Move m[256]; int n = moves(p, m), sc[256], top = -WIN * 2, bi = -1;
  for (int i = 0; i < n; i++) { sc[i] = hist[p->side][m[i].from][m[i].to]; if (m[i].from == from && m[i].to == to) sc[i] = 1 << 30; else if (p->b[m[i].from] == K) sc[i] += 1 << 12; else for (int d = 0; d < 4; d++) { int q = m[i].to + D[d], x = p->b[q]; if (x == (p->side ? M : S)) { int y = p->b[q + D[d]]; if (y == (p->side ? S : M) || (p->side && y == K)) sc[i] += 1 << 20; } else if (!p->side && x == K) sc[i] += 1 << 14; } }
  for (int i = 0; i < n; i++) {
    int j = i; for (int k = i + 1; k < n; k++) if (sc[k] > sc[j]) j = k; Move t = m[i]; m[i] = m[j]; m[j] = t; int ts = sc[i]; sc[i] = sc[j]; sc[j] = ts;
    Undo u; int r = make(p, m[i].from, m[i].to, &u), v; if (!r && again(p->key) >= 2) { undo(p, &u); continue; }
    if (r) v = WIN - ply - 1;
    else if (bi < 0) v = -search(p, depth - 1, -b, -a, ply + 1, NULL);
    else { v = -search(p, depth - 1, -a - 1, -a, ply + 1, NULL); if (v > a && v < b) v = -search(p, depth - 1, -b, -a, ply + 1, NULL); }
    undo(p, &u); if (v > top) { top = v; bi = i; } if (v > a) a = v; if (a >= b) { if (hist[p->side][m[i].from][m[i].to] < 1 << 11) hist[p->side][m[i].from][m[i].to] += depth * depth; break; }
  }
  if (bi < 0) return -WIN + ply; // no move left
  *e = (Entry){p->key, (int16_t)(top > 32000 ? 32000 : top < -32000 ? -32000 : top), (uint8_t)depth, (uint8_t)(top >= b ? 1 : top <= a0 ? 2 : 0), m[bi].from, m[bi].to}; if (best) *best = m[bi]; return top;
}
static Move think(Pos *p, int depth) { Move best = {0, 0}; // 0, 0 when there is no move
  for (int d = 1; d <= depth; d++) { int v = search(p, d, -WIN * 2, WIN * 2, 0, &best); if (abs(v) > WIN - 300) break; } return best; }

/* ---- one game. 1 the Swedes win, 0 the Muscovites, 2 nobody ---- */
typedef struct { int8_t f[F], y; } Case; // every number the score is made of, and how the game ended
static Case *bag; static int nbag, cap; static long seenall;
static void note(const Pos *p) {
  Case *x = &bag[seenall++ % cap]; if (nbag < cap) nbag++; memset(x, 0, sizeof *x); x->y = -1; Feat f; look(p, &f); for (int i = 0; i < f.n; i++) x->f[f.i[i]] = f.v[i];
  for (int i = 12; i < 109; i++) { int m = p->b[i]; if (m == E || m == W) continue; x->f[(m - 1) * 15 + CLS[i]]++; if (m == M) x->f[69] += (p->b[i + 10] == M) + (p->b[i + 12] == M); }
}
static Move any(Pos *p) { Move m[256]; int n = moves(p, m); while (n) { int i = rnd() % n; Undo u; make(p, m[i].from, m[i].to, &u); int bad = again(p->key) >= 2; undo(p, &u); if (!bad) return m[i]; m[i] = m[--n]; } return (Move){0, 0}; }
static int game(int dm, int ds, double slip, int keep, int *len) {
  Pos p; start(&p); npast = fresh = 0; salt = rnd() | 1; memset(hist, 0, sizeof hist); memset(tt, 0, TB * sizeof *tt); int res = 2, ply = 0; long first = seenall;
  for (; ply < 400; ply++) {
    past[npast++] = p.key;
    if (keep && ply > 3 && !(p.side ? lines(&p) : falls(&p))) note(&p);
    Move x = unit() < slip ? any(&p) : think(&p, p.side ? ds : dm); if (!x.from) { res = !p.side; break; } Undo u; int r = make(&p, x.from, x.to, &u); if (u.n) fresh = npast;
    if (r) { res = r == 1; ply++; break; } if (p.side && shut(&p)) { res = 0; ply++; break; }
  }
  for (long i = first; i < seenall; i++) bag[i % cap].y = res == 2 ? 1 : res * 2; if (len) *len = ply; return res;
}
static void fit(int steps) { // logistic regression on how the games ended
  static double x[F], g1[F], g2[F]; double loss = 0; memset(g1, 0, sizeof g1); memset(g2, 0, sizeof g2); for (int i = 0; i < F; i++) x[i] = w[i] / 400.;
  for (int t = 1; t <= steps; t++) { double g[F] = {0}; for (int j = 0; j < 512; j++) { Case *c = &bag[rnd() % nbag]; double z = 0; for (int k = 0; k < F; k++) z += x[k] * c->f[k]; double q = 1 / (1 + exp(-z)), y = c->y / 2., d = (q - y) / 512; if (t > steps - 100) loss -= (y * log(q + 1e-9) + (1 - y) * log(1 - q + 1e-9)) / 51200; for (int k = 0; k < F; k++) g[k] += d * c->f[k]; }
    double rate = .03 * (1 - .95 * t / steps); for (int k = 0; k < F; k++) { double e = g[k] + 1e-4 * x[k]; g1[k] = .9 * g1[k] + .1 * e; g2[k] = .999 * g2[k] + .001 * e * e; x[k] -= rate * (g1[k] / (1 - pow(.9, t))) / (sqrt(g2[k] / (1 - pow(.999, t))) + 1e-8); } }
  for (int i = 0; i < F; i++) w[i] = (int)lrint(x[i] * 400); fprintf(stderr, "  %d positions, loss %.3f\n", nbag, loss);
}
static long perft(Pos *p, int d) { if (!d) return 1; Move m[256]; int n = moves(p, m); long s = 0; for (int i = 0; i < n; i++) { Undo u; int r = make(p, m[i].from, m[i].to, &u); s += r ? 1 : perft(p, d - 1); undo(p, &u); } return s; }

static int plain(Pos *p, int d, int ply) { // no shortcuts: every move, to a fixed depth
  if (ply && (p->side ? lines(p) : falls(p))) return WIN - ply - 1; if (!d) return judge(p, ply); Move m[256]; int n = moves(p, m), top = -WIN + ply;
  for (int i = 0; i < n; i++) { Undo u; int r = make(p, m[i].from, m[i].to, &u), s = r ? WIN - ply - 1 : -plain(p, d - 1, ply + 1); undo(p, &u); if (s > top) top = s; } return top;
}
int main(int c, char **v) {
  if (c < 4) return fprintf(stderr, "see the top of the source\n"), 1; const char *rules = strcmp(v[2], "-") ? v[2] : ""; setup(rules); tt = calloc(TB, sizeof *tt);
  if (!strcmp(v[1], "perft")) { Pos p; start(&p); for (int d = 1; d <= atoi(v[3]); d++) printf("%d %ld\n", d, perft(&p, d)); return 0; }
  if (!strcmp(v[1], "check")) { // random games: is the running score what a fresh count gives, and does taking a move back restore everything?
    for (int i = 0; i < F; i++) w[i] = (int)(rnd() % 801) - 400; long n = 0; for (int g = 0; g < atoi(v[3]); g++) { Pos p; start(&p); for (int k = 0; k < 150; k++) {
      Case one; bag = &one; cap = 1; nbag = 0; seenall = 0; note(&p); int t = 0; for (int i = 0; i < F; i++) if (i < 45 || i == 69) t += w[i] * one.f[i]; if (t != p.v) return printf("score %d, counted %d\n", p.v, t), 1; n++;
      Move m[256]; int q = moves(&p, m); if (!q) break; Pos was = p; Undo u; for (int i = 0; i < q; i++) { make(&p, m[i].from, m[i].to, &u); undo(&p, &u); if (memcmp(&p, &was, sizeof p)) return puts("a move taken back changes something"), 1; }
      Move x = m[rnd() % q]; if (make(&p, x.from, x.to, &u)) break; } } printf("%ld positions agree\n", n); return 0;
  }
  if (!strcmp(v[1], "dump")) { // random positions with their value two moves ahead, for the JavaScript copy to compare with
    FILE *f = fopen(v[3], "r"); for (int i = 0; i < F; i++) if (fscanf(f, "%d", &w[i]) != 1) return 1; fclose(f);
    for (int g = 0; g < atoi(v[4]); g++) { Pos p; start(&p); int res = 0; for (int k = 0; k < 90 && !res; k++) { Move m[256]; int n = moves(&p, m); if (!n) break; Move x = m[rnd() % n]; Undo u; res = make(&p, x.from, x.to, &u); if (!res && rnd() % 6 == 0) { for (int r = 0; r < 9; r++) for (int q = 0; q < 9; q++) putchar('0' + p.b[AT(r, q)]); printf(" %d %d %d\n", p.side, p.v, plain(&p, 2, 0)); } } } return 0;
  }
  if (!strcmp(v[1], "learn")) {
    int per = atoi(v[4]); rng ^= (uint64_t)atoi(v[5]) * 0x9E3779B97F4A7C15ull; cap = per * 120; bag = malloc(sizeof *bag * cap); noise = 100; double sum[F] = {0}; int many = 0;
    for (int round = 0; round < 14; round++) { int s[3] = {0}, d = round < 7 ? 2 : 3, n = round < 7 ? per : per / 2; clock_t t = clock(); for (int g = 0; g < n; g++) s[game(d, d, round ? .05 : 1, 1, NULL)]++; fprintf(stderr, "%s round %d, looking %d ahead: king out %d, taken %d, neither %d, %.0f s\n", rules, round, round ? d : 0, s[1], s[0], s[2], (double)(clock() - t) / CLOCKS_PER_SEC); fit(1500); if (round > 8) { many++; for (int i = 0; i < F; i++) sum[i] += w[i]; } }
    FILE *f = fopen(v[3], "w"); for (int i = 0; i < F; i++) fprintf(f, "%d\n", (int)lrint(sum[i] / many)); fclose(f); return 0;
  }
  if (!strcmp(v[1], "play")) {
    FILE *f = fopen(v[3], "r"); for (int i = 0; i < F; i++) if (fscanf(f, "%d", &w[i]) != 1) return 1; fclose(f);
    int dm = atoi(v[4]), ds = atoi(v[5]), g = atoi(v[6]), s[3] = {0}; long plies = 0; rng ^= (uint64_t)atoi(v[7]) * 0x9E3779B97F4A7C15ull; noise = 60; clock_t t = clock();
    for (int i = 0; i < g; i++) { int l; s[game(dm, ds, 0, 0, &l)]++; plies += l; }
    printf("%s M%d S%d games %d out %d taken %d neither %d moves %.1f seconds %.1f\n", v[2], dm, ds, g, s[1], s[0], s[2], (double)plies / g, (double)(clock() - t) / CLOCKS_PER_SEC); return 0;
  }
  return 1;
}
