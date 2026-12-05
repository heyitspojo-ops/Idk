// The Prehistoric Picture Show: Hatzegopteryx. Saturday-morning TV cartoon: painted backdrops, outlined cel characters,
// limited animation, cartoon gags. Treatment: reels/prehistoric-picture-show/TREATMENT.md.
import { loadToonFonts, toonCanvas, textures, setClock, twos, seg, eo, back, popIn, lerp, TAU, spline, ellipse, rect, rrect, text, rng,
  weave, oldFilm, irisClip, speedLines, sparkle } from '../../bucket-shared/toon2d.js';
import { HB, backdrop, grad, paint, glow, ridge, hatz, cousin, titano, mailman, plaque, tape, newspaper, fragment, boulder, burst, caption, title, cel, local } from '../../bucket-shared/toon-hb.js';
import { host, boneSection, vertebra, bus } from '../../bucket-shared/toon-prehistoric.js';
import { CUTS, DURATION, M, CAPS } from './timeline.js';

export const duration = DURATION;
await loadToonFonts();
const { ctx, begin } = toonCanvas();
textures();
const W = 1080, H = 1920, R = rng(9);

// ---------- painted backdrops (cached once) ----------
const BG = {
  night: backdrop(1400, 1920, (g, w, h) => {
    g.fillStyle = grad(g, 0, h, [HB.night, HB.nightL, HB.dusk]); g.fillRect(0, 0, w, h);
    for (let i = 0; i < 90; i++) { g.fillStyle = `rgba(255,250,220,${0.3 + R() * 0.6})`; g.fillRect(R() * w, R() * 900, 3, 3); }
    glow(g, 700, 560, 520, HB.moon, 0.35); paint(g, ellipse(700, 560, 230, 230, 60), HB.moon, { soft: 2 });
    paint(g, ellipse(640, 500, 40, 34, 20), '#E2D199', { soft: 3 }); paint(g, ellipse(780, 640, 56, 40, 20), '#E2D199', { soft: 3 });
    paint(g, ridge(0, w, 1120, 90, 3), HB.cliffL, { soft: 3 }); paint(g, rect(0, 1250, w, 200), HB.mist, { soft: 30, alpha: 0.35 }); paint(g, ridge(0, w, 1330, 60, 4), HB.cliff, { soft: 2 });
  }),
  museum: backdrop(2300, 1920, (g, w, h) => {
    g.fillStyle = grad(g, 0, 1250, [HB.wallD, HB.wall]); g.fillRect(0, 0, w, 1250);
    g.fillStyle = HB.woodD; g.fillRect(0, 1000, w, 250); g.fillStyle = grad(g, 1250, h, [HB.wood, HB.woodD]); g.fillRect(0, 1250, w, h);
    for (const x of [80, 1000, 1500, 2220]) { paint(g, rect(x - 70, 120, 140, 1130), HB.marble, { soft: 2, wash: 'rgba(60,50,40,0.5)' }); paint(g, rect(x - 95, 100, 190, 60), HB.marble, { soft: 2 }); }
    for (const x of [560, 1260, 1850]) glow(g, x, 700, 700, HB.spot, 0.32);
    paint(g, rect(1630, 330, 440, 520), HB.woodD, { soft: 1 }); paint(g, rect(1660, 360, 380, 460), '#7FB3C9', { soft: 1 });
    paint(g, spline([[1740, 520], [1830, 470], [1950, 520], [1980, 640], [1860, 720], [1750, 660]], true, 6), '#6E9E4A', { soft: 2 });
  }),
  dig: backdrop(1400, 1920, (g, w, h) => {
    g.fillStyle = grad(g, 0, 1200, [HB.night, HB.dusk, HB.sunset]); g.fillRect(0, 0, w, h);
    paint(g, ridge(0, w, 900, 120, 7), '#4A3A5E', { soft: 3 }); paint(g, ridge(0, w, 1080, 70, 8), '#5E4630', { soft: 2 });
    g.fillStyle = grad(g, 1150, h, [HB.dirt, HB.dirtD]); g.fillRect(0, 1150, w, h);
    paint(g, ellipse(700, 1270, 330, 70, 40), HB.dirtD, { soft: 4 }); paint(g, ellipse(700, 1262, 290, 50, 40), '#3A2618', { soft: 4 });
    paint(g, [[1050, 1160], [1190, 900], [1330, 1160]], '#C7B48A', { soft: 2, wash: 'rgba(60,40,20,0.5)' }); glow(g, 330, 1060, 380, '#FFD27A', 0.5);
  }),
  town: backdrop(1400, 1920, (g, w, h) => {
    g.fillStyle = grad(g, 0, 1150, [HB.sky, HB.skyL]); g.fillRect(0, 0, w, h);
    paint(g, ridge(0, w, 980, 70, 11), '#8DB37A', { soft: 3 });
    [[60, 760, '#E7B7A0'], [380, 700, '#F2D9A0'], [760, 740, '#B9D3C3'], [1080, 690, '#E7C0C8']].forEach(([x, y, c]) => { paint(g, rect(x, y, 260, 400), c, { soft: 2, wash: 'rgba(60,40,40,0.25)' }); paint(g, [[x - 20, y], [x + 130, y - 130], [x + 280, y]], '#9C5A4A', { soft: 2 }); });
    g.fillStyle = '#B8B2A6'; g.fillRect(0, 1150, w, 90); g.fillStyle = grad(g, 1240, h, [HB.road, '#4E4D52']); g.fillRect(0, 1240, w, h);
  }),
  cliff: backdrop(1400, 1920, (g, w, h) => {
    g.fillStyle = grad(g, 0, 1100, ['#6FA9D6', '#F2C48A']); g.fillRect(0, 0, w, h);
    paint(g, rect(0, 1000, w, 220), '#3F7FA6', { soft: 2 }); paint(g, ridge(0, 520, 980, 40, 12, 1060), '#5A7A6A', { soft: 3 });
    paint(g, ridge(0, w, 1200, 50, 13), '#9A8A6A', { soft: 2, wash: 'rgba(50,40,30,0.6)' });
  }),
  jungle: backdrop(1400, 1920, (g, w, h) => {
    g.fillStyle = grad(g, 0, 1100, ['#5B3E7A', '#C7607A', HB.sunset]); g.fillRect(0, 0, w, h);
    paint(g, [[300, 1000], [620, 520], [700, 520], [1050, 1000]], '#4E3550', { soft: 3 }); glow(g, 660, 500, 160, '#FF8A50', 0.5);
    paint(g, ridge(0, w, 960, 80, 14), '#2C4A3A', { soft: 3 }); paint(g, ridge(0, w, 1080, 60, 15), HB.jungle, { soft: 2 });
    g.fillStyle = grad(g, 1180, h, [HB.sand, '#B08A55']); g.fillRect(0, 1180, w, h);
  }),
};
const ferns = backdrop(1400, 1920, g => { [[60, 1420, 1.5], [330, 1400, 1.2], [1240, 1440, 1.4]].forEach(([x, y, s]) => { for (let i = -4; i <= 4; i++) paint(g, xf(spline([[0, 0], [90, -24], [230, 0], [90, 24]], true, 4), x, y, -Math.PI / 2 + i * 0.3, s), i % 2 ? HB.jungleL : HB.jungle, { soft: 1.5 }); }); }, false);
function xf(pts, x, y, a, s) { const c = Math.cos(a), si = Math.sin(a); return pts.map(([u, v]) => [x + (c * u - si * v) * s, y + (si * u + c * v) * s]); }

// ---------- helpers ----------
const kick = t => M.hits.reduce((s, h) => s + (t > h ? Math.exp(-(t - h) * 9) : 0), 0);
function camera(t, z = 1, fx = 540, fy = 900) { // punchy stand: zoom about a focus + shake on hits + small bounce
  const k = kick(t), sh = k * 14, f = Math.floor(t * 24);
  ctx.translate(fx + Math.sin(f * 12.9) * sh, fy + Math.cos(f * 7.3) * sh + Math.sin(t * 5) * 3); const zz = z + 0.05 * k; ctx.scale(zz, zz); ctx.translate(-fx, -fy);
}
const bg = (img, x = 160, y = 0) => ctx.drawImage(img, -x, -y);
const pop = (t, t0, x, y, f, d = 0.22) => { const k = popIn(t, t0, d, 2.8); if (k <= 0.001) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.translate(-x, -y); f(); ctx.restore(); };
const hopY = (t, a, b, h) => -Math.sin(Math.PI * seg(t, a, b)) * h;
const sqAt = (t, t0) => (t > t0 && t < t0 + 0.25 ? 1 - 0.25 * Math.sin(Math.PI * seg(t, t0, t0 + 0.25)) : 1);
const tag = (x, y, str) => { cel(ctx, rrect(x - 110, y - 34, 220, 64, 14), HB.white, { lw: 4 }); text(ctx, str, x, y + 12, { font: '600 34px Jost', align: 'center', fill: HB.ink }); };
function logo(t, t0, cy) {
  const k = popIn(t, t0, 0.5, 1.8), a = (1 - eo(seg(t, t0, t0 + 0.5))) * -TAU; if (k <= 0) return;
  ctx.save(); ctx.translate(540, cy); ctx.rotate(a); ctx.scale(k, k); ctx.translate(-540, -cy);
  text(ctx, 'THE', 540, cy - 150, { font: '600 58px Jost', align: 'center', fill: HB.white, track: 14 });
  title(ctx, 'PREHISTORIC', 540, cy - 10, 108, HB.yellow, { bounce: t > M.showWord ? 1 : 0, t });
  title(ctx, 'PICTURE SHOW!', 540, cy + 120, 92, '#F28A3C', { bounce: t > M.showWord ? 1 : 0, t: t + 1 });
  ctx.restore();
}

// ---------- scenes ----------
const S = {};
S.title = t => {
  ctx.save(); camera(t, lerp(1.12, 1, eo(seg(t, 0, 0.5)))); bg(BG.night);
  const fp = seg(t, ...M.fly); if (fp > 0 && fp < 1) { ctx.save(); ctx.filter = 'brightness(0.12)'; hatz(ctx, lerp(-400, 1500, fp), 760, 0.32, { pose: 'spread' }); ctx.restore(); }
  if (t > M.beak) hatz(ctx, 300, lerp(1620, 1260, eo(seg(t, M.beak, M.beak + 0.16))), 0.95, { grin: 1, brow: [0.25, 6 + 6 * Math.sin(t * 20)], look: [0.6, -0.2], sq: sqAt(t, M.beak + 0.16) });
  logo(t, 0.15, 1080);
  pop(t, M.kicker, 540, 330, () => text(ctx, 'Live from 66 million years ago...', 540, 340, { font: '70px Oleo', align: 'center', fill: HB.moon, maxW: 980 }));
  ctx.restore();
};
S.studio = t => {
  const pan = t < M.whip ? 160 : lerp(160, 1240, eo(seg(t, M.whip, M.whip + 0.22)));
  ctx.save(); camera(t, lerp(1.1, 1, eo(seg(t, 5.2, 5.6)))); bg(BG.museum, pan);
  ctx.translate(160 - pan, 0);
  host(ctx, 150, 1340, 0.72); // the narrator: a held drawing
  cel(ctx, rect(330, 1150, 460, 200), HB.marble, { shade: { pts: rect(330, 1300, 460, 60), color: '#A89F8A', alpha: 0.7 } });
  const alive = t > M.alive, st = (t > M.stretch && t < M.stretch + 0.4) ? 1 + 0.25 * Math.sin(Math.PI * seg(t, M.stretch, M.stretch + 0.4)) : sqAt(t, M.alive);
  ctx.save(); if (!alive) ctx.filter = 'grayscale(1) brightness(1.05)';
  hatz(ctx, 500, 1152, 0.8, { lid: alive ? 0 : 0.85, grin: alive ? 1 : 0, brow: alive ? [0.2, 10] : [0, 0], look: [0.7, 0.2], sq: st }); ctx.restore();
  if (alive && t < M.alive + 0.4) for (let i = 0; i < 5; i++) sparkle(ctx, 420 + i * 70, 640 + (i % 2) * 90, 34 * (1 - seg(t, M.alive, M.alive + 0.4)), { fill: HB.white });
  plaque(ctx, 560, 1252, 430, 150, [['HATZEGOPTERYX', '50px Slab'], ['thambema', '44px Oleo'], ['(HAT-seg-OP-ter-ix)', '600 28px Jost']]);
  plaque(ctx, 1850, 930, 420, 110, [['HAȚEG ISLAND', '46px Slab'], ['Late Maastrichtian', '600 30px Jost']]);
  ctx.restore();
  if (t > M.whip && t < M.whip + 0.22) speedLines(ctx, W, H, t, 1 - seg(t, M.whip, M.whip + 0.22));
};
S.fossils = t => {
  ctx.save(); camera(t, 1, 540, 1100); bg(BG.dig);
  const spots = [[260, 1230, 1.0, -0.3, 0], [880, 1220, 0.9, 0.4, 1], [380, 1340, 0.9, 0.1, 2], [720, 1360, 1.1, -0.08, 3]];
  spots.forEach(([x, y, s, r, k], i) => { const t0 = M.frags[i] - 0.3, p = seg(t, t0, t0 + 0.3); if (p <= 0) return;
    fragment(ctx, lerp(540, x, p), lerp(1260, y, p) - Math.sin(Math.PI * p) * 380, s * (1 - 0.2 * (sqAt(t, t0 + 0.3) < 1)), r + (1 - p) * TAU, k); });
  if (t > M.skullW) tag(260, 1130, 'SKULL'); if (t > M.humerus) tag(720, 1270, 'HUMERUS');
  const pp = seg(t, M.paper[0], M.paper[0] + 0.35), out = seg(t, M.paper[1], M.paper[1] + 0.2);
  if (pp > 0 && out < 1) newspaper(ctx, 540 - out * 900, 720 - out * 600, 0.95 * eo(pp) * (1 - out * 0.5), (1 - eo(pp)) * TAU * 2.5 + 0.04 + out * 2);
  ctx.restore();
};
S.numbers = t => {
  if (t < M.closeUp) {
    ctx.save(); camera(t, lerp(1.2, 1, eo(seg(t, M.walkIn[1], M.walkIn[1] + 0.3))), 540, 900); bg(BG.town);
    const wi = eo(seg(t, ...M.walkIn)), spread = t > M.wingspan;
    hatz(ctx, lerp(1300, 540, wi), 1290, 0.92, { pose: spread ? 'spread' : 'stand', step: t * 3, grin: spread ? 1 : 0, look: [-0.3, -0.5], sq: sqAt(t, M.wingspan) });
    bus(ctx, 190, 1330, 680);
    tape(ctx, 90, 1000, 560, '10–12 m', eo(seg(t, M.wingspan + 0.2, M.twelve)));
    ctx.restore(); return;
  }
  ctx.save(); camera(t, lerp(1.15, 1, eo(seg(t, M.closeUp, M.closeUp + 0.3))), 540, 1000); bg(BG.town, 300);
  const sc = t > M.scare;
  mailman(ctx, 160, 1340 + (sc ? hopY(t, M.scare, M.scare + 0.5, 140) : 0), 1.0, { pose: sc ? 'jump' : 'stand', look: [1, 0.3], hatUp: sc ? seg(t, M.scare, M.scare + 0.5) : 0 });
  hatz(ctx, 1150, 1900, 1.6, { flip: -1, mouth: t > M.three ? 1 : 0, look: [0.8, 0.4], brow: t > M.three ? [-0.3, 0] : [0.1, 4], grin: t > M.three ? 0 : 1 });
  tape(ctx, 290, 1060, 1040, '3 m', eo(seg(t, M.skull, M.three)));
  ctx.restore();
};
S.skulls = t => {
  ctx.save(); camera(t, 1, 540, 900); bg(BG.museum, 560);
  for (const x of [270, 800]) cel(ctx, rect(x - 190, 1180, 380, 180), HB.marble, { shade: { pts: rect(x - 190, 1310, 380, 60), color: '#A89F8A', alpha: 0.7 } });
  cousin(ctx, 230, 1182, 0.72, { wide: t > M.notThis + 0.1 ? 1.5 : 1, look: t > M.notThis ? [1, 0.3] : [0.4, 0], brow: [-0.2, 4] });
  const hp = seg(t, ...M.hopOn);
  if (hp > 0) hatz(ctx, lerp(1350, 760, eo(hp)), 1182 + hopY(t, ...M.hopOn, 260), 0.62, { flip: -1, pose: t > M.flex ? 'flex' : 'stand', grin: 1, brow: [-0.2, 6], look: [0.6, 0], sq: sqAt(t, M.hopOn[1]) });
  if (t > M.flex && t < M.flex + 0.6) for (let i = 0; i < 4; i++) sparkle(ctx, 640 + i * 60, 720 + (i % 2) * 60, 40, { fill: HB.white });
  plaque(ctx, 270, 1270, 340, 120, [['MOST AZHDARCHIDS', '34px Slab'], ['light, slender skull', '600 28px Jost']]);
  if (hp > 0.9) plaque(ctx, 800, 1270, 340, 120, [['HATZEGOPTERYX', '36px Slab'], ['broad & heavy skull', '600 28px Jost']]);
  pop(t, M.xray, 300, 560, () => { cel(ctx, ellipse(300, 560, 130, 130, 40), '#173A4A'); boneSection(ctx, 300, 560, 90, 'hollow'); tag(300, 730, 'HOLLOW'); });
  pop(t, M.xray + 0.35, 800, 560, () => { cel(ctx, ellipse(800, 560, 130, 130, 40), '#173A4A'); boneSection(ctx, 800, 560, 90, 'spongy'); tag(800, 730, 'SPONGY'); });
  ctx.restore();
};
S.neck = t => {
  ctx.save(); camera(t, 1, 540, 900); bg(BG.cliff);
  const cr = seg(t, M.rocks[0] + 0.2, M.rocks[0] + 0.35), hit = t > M.rocks[1];
  cousin(ctx, 260, 1300, 0.78, { neck: 420, crumple: cr, wide: cr > 0 ? 1.6 : 1, look: cr > 0 ? [0, -1] : [1, 0], brow: [-0.3, 6] });
  hatz(ctx, 640, 1310, 0.72, { grin: hit ? 1 : 0, look: hit ? [0.3, -0.9] : [-0.6, 0], brow: [0.2, 4], sq: sqAt(t, M.rocks[1]) });
  // rocks: one onto each head
  const r1 = seg(t, M.rocks[0], M.rocks[0] + 0.25), r2 = seg(t, M.rocks[1] - 0.25, M.rocks[1]);
  if (r1 > 0) boulder(ctx, 320, lerp(-100, 1300 - (330 + 40 + 420 * 0.3) * 0.78 - 60, r1 * r1), 70, r1);
  if (r2 > 0 && !hit) boulder(ctx, 760, lerp(-100, 830, r2 * r2), 80, r2);
  if (hit) { const p = seg(t, M.rocks[1], M.rocks[1] + 0.5); for (let i = 0; i < 4; i++) boulder(ctx, 760 + (i - 1.5) * 120 * p * 2, 830 - Math.sin(Math.PI * p) * 160 + p * 300, 30, i + p * 6); pop(t, M.rocks[1], 820, 620, () => burst(ctx, 820, 620, 150, 'BONK!')); }
  // X-ray screen over his neck: vertebra EME 315
  const xi = seg(t, M.xrayNeck[0], M.xrayNeck[0] + 0.2), xo = seg(t, M.xrayNeck[1], M.xrayNeck[1] + 0.2);
  if (xi > 0 && xo < 1) { const y0 = lerp(-700, 520, eo(xi)) - xo * 1200;
    cel(ctx, rrect(560, y0, 440, 520, 24), '#173A4A'); vertebra(ctx, 780, y0 + 270, 0.8, { glow: eo(seg(t, M.eme, M.eme + 0.3)) });
    pop(t, M.eme, 780, y0 + 460, () => tag(780, y0 + 460, 'EME 315')); text(ctx, 'X-RAY', 780, y0 + 60, { font: '44px Slab', align: 'center', fill: '#7FD3CB' }); }
  pop(t, M.halfSign, 450, 560, () => { cel(ctx, rrect(250, 520, 400, 90, 18), HB.yellow); text(ctx, 'HALF THE NECK!', 450, 582, { font: '44px Slab', align: 'center', fill: HB.ink }); });
  ctx.restore();
};
S.island = t => {
  ctx.save(); camera(t, t > M.top ? lerp(1.12, 1.06, seg(t, M.top, M.top + 0.6)) : 1, 600, 1100); bg(BG.jungle);
  const up = eo(seg(t, M.top, M.top + 0.12)), run = seg(t, M.run, M.run + 1.2);
  [[730, 0.72], [965, 0.68]].forEach(([x, s], i) => titano(ctx, x + run * run * 1200, 1340, s, { flip: -1, up, wide: up > 0 ? 1.6 : 1, sweat: up, run: t > M.run ? 1 : 0, step: t, look: up > 0 ? [-0.8, -0.8] : [-0.5, 0.4], seed: 40 + i }));
  const sn = seg(t, ...M.sneak), x = lerp(-420, 250, sn) + seg(t, M.run, M.run + 1) * 120;
  hatz(ctx, x, 1340, 0.74, { pose: t < M.top ? 'tiptoe' : 'stand', step: t * 2.2, lid: t < M.top ? 0.45 : 0, brow: t < M.top ? [0.35, 0] : [0.4, -4], mouth: t > M.top ? 0.7 : 0, look: [0.9, 0.3] });
  if (t > M.run) for (let i = 0; i < 4; i++) cel(ctx, ellipse(560 + run * 1000 - i * 90, 1320 - i * 10, 60 + i * 15, 40 + i * 10, 20), '#E8D8B6', { lw: 4 });
  ctx.drawImage(ferns, -160, 0);
  ctx.restore();
};
S.signoff = t => {
  if (t < M.logo) {
    ctx.save(); camera(t, 1, 540, 1000); bg(BG.museum);
    host(ctx, 260, 1360, 0.9);
    hatz(ctx, 720, 1362 + hopY(t, M.popIn - 0.3, M.popIn, 300), 0.7, { pose: 'flex', grin: 1, brow: [0.2, 8], look: [-0.6, 0], flip: -1, sq: sqAt(t, M.popIn) });
    pop(t, M.thatsShow, 540, 420, () => title(ctx, "THAT'S OUR SHOW!", 540, 440, 78, HB.yellow));
    ctx.restore(); return;
  }
  ctx.save(); camera(t, lerp(1.15, 1, eo(seg(t, M.logo, M.logo + 0.4)))); bg(BG.night);
  hatz(ctx, 320, lerp(1640, 1240, eo(seg(t, M.logo + 0.4, M.logo + 0.6))), 0.95, { grin: 1, lid: t > M.wink && t < M.wink + 0.35 ? 1 : 0, brow: [0.25, 8], look: [0.6, -0.2] });
  logo(t, M.logo, 1080);
  pop(t, M.nextTime, 540, 330, () => text(ctx, 'See you next time!', 540, 350, { font: '86px Oleo', align: 'center', fill: HB.moon }));
  ctx.restore();
};

// ---------- transitions + frame ----------
function frame(t) {
  let i = CUTS.length - 1; while (i > 0 && t < CUTS[i].at) i--;
  const c = CUTS[i], lt = t - c.at, d = 0.25;
  if (i > 0 && lt < d && c.in !== 'cut') {
    const p = eo(lt / d); S[CUTS[i - 1].scene](c.at - 0.01);
    ctx.save();
    if (c.in === 'iris') irisClip(ctx, 540, 900, p * 1250); else if (c.in === 'zip') ctx.translate(lerp(W, 0, p), 0); else { ctx.beginPath(); ctx.rect(-60, -60, (W + 120) * p, H + 120); ctx.clip(); }
    S[c.scene](t); ctx.restore(); if (c.in === 'iris') ctx.restore(); if (c.in === 'zip') speedLines(ctx, W, H, t, 1 - p); return;
  }
  S[c.scene](t);
}
window.renderFrame = t => {
  begin(); const tt = twos(t, 12); setClock(tt);
  ctx.fillStyle = HB.ink; ctx.fillRect(0, 0, W, H);
  ctx.save(); const [wx, wy] = weave(t); ctx.translate(wx, wy);
  frame(tt);
  let cap = null; for (const [at, s] of CAPS) if (tt >= at) cap = s;
  if (cap) caption(ctx, cap, 1480);
  if (t > M.irisOut[0]) { irisClip(ctx, 472, 800, lerp(1400, 0, eo(seg(t, M.irisOut[0], M.irisOut[1]))), true); ctx.fillStyle = '#0E0A08'; ctx.fillRect(-60, -60, W + 120, H + 120); ctx.restore(); }
  ctx.restore();
  begin(); oldFilm(ctx, W, H, t, 0.75);
};
