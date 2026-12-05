// The Prehistoric Picture Show: Hatzegopteryx. 1960s Saturday-morning cartoon (2D cels on the animation stand).
// Treatment: reels/prehistoric-picture-show/TREATMENT.md. Engine: bucket-shared/toon2d.js, cast: bucket-shared/toon-prehistoric.js.
import { loadToonFonts, toonCanvas, textures, setClock, twos, seg, eo, back, popIn, lerp, clamp, TAU, shape, plane, ink, text, star, starPts, sparkle, rays,
  ellipse, rect, rrect, xform, weave, oldFilm, irisClip, speedLines, arrow } from '../../bucket-shared/toon2d.js';
import { TV, hatz, titano, skull, boneSection, vertebra, host, bus, person, fragment, islandMap, fern, caption } from '../../bucket-shared/toon-prehistoric.js';
import { CUTS, DURATION, M, CAPS } from './timeline.js';

export const duration = DURATION;
await loadToonFonts();
const { ctx, begin } = toonCanvas();
textures();
const W = 1080, H = 1920;

// ---------- helpers ----------
const fill = c => { ctx.fillStyle = c; ctx.fillRect(-60, -60, W + 120, H + 120); };
const T = (s, x, y, font, o = {}) => text(ctx, s, x, y, { font, align: 'center', fill: TV.ink, ...o });
const scaled = (x, y, k, f) => { if (k <= 0.001) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.translate(-x, -y); f(); ctx.restore(); };
const spun = (x, y, k, a, f) => { if (k <= 0.001) return; ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.scale(k, k); ctx.translate(-x, -y); f(); ctx.restore(); };
const kick = t => M.hits.reduce((s, h) => s + (t > h ? 0.045 * Math.exp(-(t - h) * 11) : 0), 0);   // stand "bump" on hits
const stand = (t, z = 1, dx = 0, dy = 0) => { ctx.translate(540 + dx, 900 + dy); const k = z + kick(t); ctx.scale(k, k); ctx.translate(-540, -900); };
const ground = (top, c1, c2) => { plane(ctx, rect(-60, -60, W + 120, top + 60), c1); plane(ctx, rect(-60, top, W + 120, H), c2); };

// the show logo: a spinning starburst card with slab lettering
function logo(t, t0, cx, cy, s = 1) {
  const p = seg(t, t0, t0 + 0.6), k = popIn(t, t0 + 0.0, 0.6, 1.6), a = (1 - eo(p)) * -TAU * 1.5;
  spun(cx, cy, k * s, a, () => {
    star(ctx, cx, cy, 470, { n: 16, inner: 0.82, fill: TV.teal, line: 6, rot: t * 0.0 });
    shape(ctx, ellipse(cx, cy, 380, 300, 50), { fill: TV.cream, line: 5, seed: 7 });
    const b = i => -24 * Math.max(0, 1 - back(seg(t, t0 + 0.6 + i * 0.1, t0 + 0.9 + i * 0.1), 3)) + (t > M.showWord && t < M.showWord + 0.3 ? -14 * Math.sin(seg(t, M.showWord, M.showWord + 0.3) * Math.PI) : 0);
    T('THE', cx, cy - 165 + b(0), '600 50px Jost', { track: 12 });
    T('PREHISTORIC', cx, cy - 40 + b(1), '104px Slab', { fill: TV.tang, plate: TV.ink, maxW: 700 });
    T('PICTURE', cx, cy + 75 + b(2), '96px Slab', { fill: TV.rasp, plate: TV.ink, maxW: 640 });
    T('SHOW!', cx, cy + 185 + b(3), '96px Slab', { fill: TV.teal, plate: TV.ink, maxW: 640 });
  });
}

// ---------- scenes: each draws a full frame at time t ----------
const S = {};
S.title = t => {
  fill(TV.mustard); rays(ctx, 540, 860, 30, 1600, TV.tangL, { rot: t * 0.5, alpha: 0.55 });
  ctx.save(); stand(t);
  scaled(540, 330, popIn(t, M.kicker, 0.25), () => T('Live from 66 million years ago...', 540, 350, '70px Oleo', { fill: TV.cream, plate: TV.raspD, maxW: 960 }));
  logo(t, 0.05, 540, 860);
  if (t > M.beak) { // the star's beak punches through the card
    const p = eo(seg(t, M.beak, M.beak + 0.14)), tipX = lerp(1200, 600, p);
    shape(ctx, starPts(800, 1170, 110 * p, 11, 0.55, 0.3), { fill: TV.ink, line: 0, seed: 3 });
    shape(ctx, [[1150, 1120], [tipX, 1175], [1150, 1230]], { fill: TV.tang, line: 5, seed: 4 });
    shape(ctx, [[1150, 1180], [tipX + 30, 1182], [1150, 1230]], { fill: TV.tangD, line: 4, seed: 5 });
    for (let i = 0; i < 6; i++) { const a = i * 1.05 + 0.3, d = 160 + 80 * p; fragment(ctx, 800 + Math.cos(a) * d, 1170 + Math.sin(a) * d, 0.22, a * 2 + t * 3, i % 3, 300 + i); }
  }
  ctx.restore();
};
S.studio = t => {
  ground(1250, TV.tang, TV.mustard);
  sparkle(ctx, 140, 330, 50, { fill: TV.cream }); sparkle(ctx, 960, 1180, 40, { fill: TV.cream });
  ctx.save(); stand(t);
  host(ctx, 230, 1310, 1.0); // held drawing: the narrator never moves
  scaled(540, 470, popIn(t, M.name, 0.28), () => T('HATZEGOPTERYX', 540, 500, '112px Slab', { fill: TV.cream, plate: TV.ink, maxW: 960 }));
  scaled(540, 590, popIn(t, M.thambema, 0.28), () => T('thambema', 540, 620, '96px Oleo', { fill: TV.mustardL, plate: TV.raspD }));
  scaled(540, 680, popIn(t, M.name + 0.25, 0.25), () => T('say it: HAT-seg-OP-ter-ix', 540, 705, '600 40px Jost', { fill: TV.ink, track: 3 }));
  scaled(760, 880, popIn(t, M.giant, 0.25), () => { shape(ctx, rrect(560, 830, 400, 78, 20), { fill: TV.rasp, line: 4, seed: 9 }); T('GIANT AZHDARCHID', 760, 885, '600 38px Jost', { fill: TV.cream, track: 3 }); });
  const st = t > M.island ? 1 + 1.2 * Math.max(0, 1 - seg(t, M.island, M.island + 0.12)) : 0; // stamp: big -> slam
  scaled(760, 1060, st, () => { islandMap(ctx, 760, 1060, 0.95); T('HAȚEG ISLAND', 760, 1215, '52px Slab', { fill: TV.cream, plate: TV.ink }); T('LATE MAASTRICHTIAN', 760, 1265, '600 34px Jost', { track: 4 }); });
  ctx.restore();
};
S.fossils = t => {
  fill(TV.teal); rays(ctx, 540, 820, 24, 1500, TV.tealL, { rot: -t * 0.4, alpha: 0.35 });
  ctx.save(); stand(t);
  scaled(540, 330, popIn(t, M.year, 0.28), () => T('NAMED 2002', 540, 360, '110px Slab', { fill: TV.mustard, plate: TV.ink }));
  scaled(540, 440, popIn(t, 11.95, 0.25), () => T('BUFFETAUT, GRIGORESCU & CSIKI', 540, 450, '600 38px Jost', { fill: TV.cream, track: 2, maxW: 960 }));
  const spots = [[290, 650, 2.4, -0.3, 0], [790, 630, 2.2, 0.4, 1], [540, 870, 2.1, 0.1, 2], [540, 1130, 2.9, -0.08, 3]];
  spots.forEach(([x, y, s, r, k], i) => {
    const t0 = M.frags[i], p = seg(t, t0 - 0.35, t0); if (p <= 0) return;
    const pulse = k === 3 ? popIn(t, M.humerus, 0.2, 3) - 1 : (popIn(t, M.skullW, 0.2, 3) - 1);
    const fx = lerp(x + (i % 2 ? 900 : -900), x, eo(p)), rot = r + (1 - eo(p)) * TAU * 1.2;
    fragment(ctx, fx, y - Math.sin(p * Math.PI) * 40, s * (1 + Math.max(0, pulse) * 0.15), rot, k, 200 + i);
  });
  scaled(290, 760, popIn(t, M.skullW, 0.22), () => T('SKULL', 290, 780, '600 40px Jost', { fill: TV.cream, track: 6 }));
  scaled(540, 1250, popIn(t, M.humerus, 0.22), () => T('HUMERUS', 540, 1290, '600 40px Jost', { fill: TV.cream, track: 6 }));
  ctx.restore();
};
S.numbers = t => {
  ground(1000, TV.cream, TV.mustardL);
  ctx.save(); stand(t, 1 + 0.25 * (1 - eo(seg(t, M.wingspan - 0.1, M.wingspan + 0.25)))); // snap zoom in
  const u = eo(seg(t, M.wingspan, M.twelve));
  T('WINGSPAN', 540, 300, '600 44px Jost', { track: 10 });
  if (u > 0) shape(ctx, xform([[-450, 0], [-200, -70], [0, 0], [200, -70], [450, 0], [200, -20], [0, 40], [-200, -20]].map(([x, y]) => [x * u, y]), 540, 520), { fill: TV.rasp, line: 5, seed: 31 });
  arrow(ctx, [540, 600], [540 + 450 * u, 600], { u: 1, head: 30, bend: 0, fill: TV.tang }); arrow(ctx, [540, 600], [540 - 450 * u, 600], { u: 1, head: 30, bend: 0, fill: TV.tang });
  scaled(540, 400, popIn(t, M.twelve, 0.25), () => T('10–12 m', 540, 430, '120px Slab', { fill: TV.tang, plate: TV.ink }));
  scaled(540, 900, popIn(t, M.twelve + 0.2, 0.25), () => { bus(ctx, 120, 940, 840); T('ABOUT ONE SCHOOL BUS', 540, 985, '600 32px Jost', { track: 3 }); });
  T('SKULL', 540, 1070, '600 44px Jost', { track: 10 });
  scaled(620, 1230, popIn(t, M.skull, 0.25), () => { skull(ctx, 560, 1230, 0.95, 'beefy'); person(ctx, 150, 1330, 260, TV.tealD); });
  scaled(890, 1090, popIn(t, M.three, 0.22, 3), () => star(ctx, 890, 1090, 95, { n: 12, inner: 0.6, fill: TV.rasp, line: 4 }));
  scaled(890, 1090, popIn(t, M.three, 0.22, 3), () => T('3 m!', 890, 1115, '72px Slab', { fill: TV.cream, plate: TV.ink }));
  ctx.restore();
};
S.skulls = t => {
  fill(TV.teal); const b = eo(seg(t, M.notThis, M.notThis + 0.18));
  plane(ctx, rect(lerp(1100, -60, b), 780, W + 120, H), TV.tang);
  ctx.save(); stand(t);
  T('MOST AZHDARCHIDS', 540, 340, '64px Slab', { fill: TV.cream, plate: TV.ink, alpha: popIn(t, M.most, 0.2) > 0 ? 1 : 0 });
  scaled(380, 560, popIn(t, M.most + 0.15, 0.28), () => skull(ctx, 380, 590, 1.15, 'light'));
  T('LIGHT & SLENDER', 380, 720, '600 34px Jost', { fill: TV.cream, track: 4, alpha: t > M.most + 0.5 ? 1 : 0 });
  if (b > 0) ctx.translate(lerp(1100, 0, b), 0);
  T('HATZEGOPTERYX', 540, 870, '72px Slab', { fill: TV.mustardL, plate: TV.ink, alpha: b });
  if (b > 0) { const sc = 1.15 * (1 + 0.12 * Math.max(0, popIn(t, M.muscle, 0.2, 3) - 1)); skull(ctx, 380, 1110, sc, 'beefy'); }
  if (t > M.muscle) for (let i = 0; i < 3; i++) sparkle(ctx, 210 + i * 30, 1020 - i * 18, 26 + 8 * Math.sin(t * 20 + i), { fill: TV.cream });
  T('BROAD & HEAVY', 380, 1255, '600 34px Jost', { fill: TV.cream, track: 4, alpha: t > M.notThis + 0.6 ? 1 : 0 });
  ctx.restore(); ctx.save(); stand(t);
  scaled(920, 560, popIn(t, M.hollow - 0.9, 0.25), () => { boneSection(ctx, 920, 560, 100, 'hollow'); T('HOLLOW', 920, 710, '600 32px Jost', { fill: TV.cream, track: 4 }); });
  scaled(920, 1100, popIn(t, M.spongy, 0.25), () => { boneSection(ctx, 920, 1100, 100, 'spongy'); T('SPONGY', 920, 1250, '600 32px Jost', { fill: TV.cream, track: 4 }); });
  ctx.restore();
};
S.neck = t => {
  fill(TV.rasp); rays(ctx, 540, 560, 24, 1200, TV.raspL, { rot: t * 0.6, alpha: 0.3 });
  ctx.save(); stand(t);
  const g = eo(seg(t, M.eme, M.eme + 0.4));
  scaled(540, 560, popIn(t, M.vert, 0.28), () => vertebra(ctx, 540, 580, 1.35, { glow: g }));
  scaled(540, 330, popIn(t, M.eme, 0.25), () => T('EME 315', 540, 350, '110px Slab', { fill: TV.mustardL, plate: TV.ink }));
  const neck = (x, len, w, label, col, t0) => scaled(x, 1250, popIn(t, t0, 0.28), () => {
    const L = len * eo(seg(t, t0, t0 + 0.35));
    shape(ctx, ellipse(x - 20, 1240, 100, 48, 30), { fill: col, line: 4, seed: x });
    ink(ctx, [[x + 40, 1215], [x + 40, 1215 - L]], w, { color: col, taper: false, wob: 0.1 }); ink(ctx, [[x + 40 - w / 2, 1215], [x + 40 - w / 2, 1215 - L]], 4, { taper: false });
    shape(ctx, [[x + 10, 1195 - L], [x + 60, 1230 - L], [x + 210, 1215 - L], [x + 60, 1180 - L]], { fill: TV.tang, line: 4, seed: x + 1 });
    shape(ctx, ellipse(x + 55, 1205 - L, 9, 9, 10), { fill: TV.ink, line: 0, off: [0, 0] });
    T(label, x + 30, 1330, '600 32px Jost', { fill: TV.cream, track: 4 });
  });
  neck(200, 330, 16, 'COUSINS', TV.tealL, M.half - 0.3); neck(660, 165, 48, 'HATZEGOPTERYX', TV.mustard, M.half);
  scaled(810, 800, popIn(t, M.heavy, 0.25, 3), () => { star(ctx, 810, 800, 135, { n: 14, inner: 0.62, fill: TV.mustardL, line: 4 }); T('BUILT', 810, 785, '52px Slab', { fill: TV.ink }); T('TOUGH!', 810, 840, '58px Slab', { fill: TV.raspD }); });
  ctx.restore();
};
S.island = t => {
  ground(1020, TV.sky, TV.sand);
  shape(ctx, ellipse(940, 760, 80, 80, 30), { fill: TV.mustardL, line: 0 });
  plane(ctx, rect(-60, 1020, W + 120, 70), TV.tealL);
  ctx.save(); stand(t);
  [[60, 1300, 1.2], [330, 1150, 0.8], [1010, 1250, 1.1], [620, 1120, 0.7]].forEach(([x, y, s], i) => fern(ctx, x, y, s, 400 + i * 10, i % 2 ? TV.leaf : TV.leafD));
  const sp = seg(t, M.stalk[0], M.stalk[1]), hx = lerp(-520, 90, eo(sp)), step = (t - M.stalk[0]) * 1.6;
  const up = eo(seg(t, M.top, M.top + 0.2));
  [[730, 0.6, 1], [950, 0.55, 2]].forEach(([x, s, i]) => titano(ctx, x, 1320, s, { flip: -1, look: up, sweat: up, shake: up * 4, step: t * 3 + i, seed: 500 + i * 20 }));
  hatz(ctx, hx, 1330, 0.8, { step: sp < 1 ? step : 0, look: t > M.top ? -0.2 : 0.1, mouth: t > M.top ? 0.6 : 0 });
  scaled(540, 370, popIn(t, M.top, 0.25, 3), () => { star(ctx, 540, 380, 230, { n: 16, inner: 0.7, fill: TV.rasp, line: 5 }); T('TOP', 540, 365, '96px Slab', { fill: TV.cream, plate: TV.ink }); T('PREDATOR!', 540, 450, '72px Slab', { fill: TV.mustardL, plate: TV.ink }); });
  scaled(540, 600, popIn(t, M.onFoot, 0.25), () => { shape(ctx, rrect(330, 560, 420, 76, 20), { fill: TV.cream, line: 4, seed: 61 }); T('STALKING ON FOOT', 540, 612, '600 38px Jost', { track: 3 }); });
  ctx.restore();
};
S.signoff = t => {
  if (t < M.logo) {
    ground(1250, TV.tang, TV.mustard); sparkle(ctx, 140, 330, 50, { fill: TV.cream });
    ctx.save(); stand(t); host(ctx, 230, 1310, 1.0);
    scaled(540, 420, popIn(t, M.thatsShow, 0.25), () => { T("THAT'S OUR", 540, 430, '100px Slab', { fill: TV.cream, plate: TV.ink }); T('SHOW!', 540, 580, '150px Slab', { fill: TV.mustardL, plate: TV.ink }); });
    scaled(640, 760, popIn(t, 43.56, 0.25), () => T('KEEP DIGGING!', 640, 780, '84px Oleo', { fill: TV.cream, plate: TV.raspD }));
    ctx.restore(); return;
  }
  fill(TV.mustard); rays(ctx, 540, 860, 30, 1600, TV.tangL, { rot: t * 0.5, alpha: 0.55 });
  ctx.save(); stand(t); logo(t, M.logo, 540, 760);
  scaled(540, 1300, popIn(t, M.nextTime, 0.28), () => T('SEE YOU NEXT TIME!', 540, 1320, '80px Oleo', { fill: TV.cream, plate: TV.raspD, maxW: 960 }));
  ctx.restore();
};

// ---------- transitions + frame ----------
function drawAt(i, t) { const c = CUTS[i]; S[c.scene](t); }
function frame(t) {
  let i = CUTS.length - 1; while (i > 0 && t < CUTS[i].at) i--;
  const c = CUTS[i], lt = t - c.at, d = 0.3;
  if (i > 0 && lt < d && c.in !== 'cut') {
    const p = eo(lt / d); drawAt(i - 1, Math.min(t, c.at - 0.01));
    if (c.in === 'zip') { ctx.save(); ctx.translate(lerp(W, 0, p), 0); ctx.beginPath(); ctx.rect(0, -60, W + 120, H + 120); ctx.clip(); drawAt(i, t); ctx.restore(); speedLines(ctx, W, H, t, 1 - p); return; }
    ctx.save();
    if (c.in === 'iris') irisClip(ctx, 540, 860, p * 1250); else { ctx.beginPath(); ctx.rect(-60, -60, W + 120, (H + 120) * p); ctx.clip(); }
    drawAt(i, t); ctx.restore(); return;
  }
  drawAt(i, t);
}
window.renderFrame = t => {
  begin(); const tt = twos(t, 12); setClock(tt);
  ctx.save(); const [wx, wy] = weave(t); ctx.translate(wx, wy);
  frame(tt);
  let cap = null; for (const [at, s] of CAPS) if (tt >= at) cap = s;
  if (cap) caption(ctx, cap, 1430, 1);
  if (t > M.irisOut[0]) { const r = lerp(1300, 0, eo(seg(t, M.irisOut[0], M.irisOut[1]))); irisClip(ctx, 540, 760, r, true); fill('#120d0a'); ctx.restore(); }
  ctx.restore();
  begin(); oldFilm(ctx, W, H, t, 1);
};
