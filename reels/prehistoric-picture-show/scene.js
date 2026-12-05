// The Prehistoric Picture Show: Hatzegopteryx. Saturday-morning TV cartoon made of drawn cels (art/, OpenAI images)
// animated the limited-animation way: held drawings that hop, pop, swap and squash; punchy stand camera; old-film crackle.
import { loadToonFonts, toonCanvas, textures, setClock, twos, seg, eo, popIn, lerp, TAU, text, weave, oldFilm, irisClip, speedLines, sparkle, tvStatic, crt } from '../../bucket-shared/toon2d.js';
import { HB, tape, burst, caption, title, plaque } from '../../bucket-shared/toon-hb.js';
import { cels, split, draw, backdrop } from '../../bucket-shared/cutout.js';
import { CUTS, DURATION, M, CAPS } from './timeline.js';

export const duration = DURATION;
await loadToonFonts();
const { ctx, begin } = toonCanvas();
textures();
const W = 1080, H = 1920;
const A = await cels('/reels/prehistoric-picture-show/art/', ['bg-night.png', 'bg-studio.png', 'bg-museum.png', 'bg-dig.png', 'bg-town.png', 'bg-cliff.png', 'bg-jungle.png',
  'hatz-grin.png', 'hatz-spread.png', 'hatz-head-closed.png', 'hatz-head-open.png', 'hatz-flex.png', 'hatz-tiptoe.png', 'hatz-loom.png', 'hatz-wave.png',
  'cousin-stand.png', 'cousin-scared.png', 'cousin-crumpled.png', 'titano-graze.png', 'titano-scared.png', 'titano-run.png', 'mailman-stand.png', 'mailman-jump.png',
  'bus.png', 'fossils.png', 'boulder.png', 'xray.png', 'lens-hollow.png', 'lens-spongy.png', 'newspaper.png', 'logo.png']);
const FOSSILS = split(A.fossils);

// ---------- helpers ----------
const kick = t => M.hits.reduce((s, h) => s + (t > h ? Math.exp(-(t - h) * 9) : 0), 0);
function camera(t, z = 1, fx = 540, fy = 960) { // punchy stand: zoom about a focus + shake on hits + a little bounce
  const k = kick(t), sh = k * 16, f = Math.floor(t * 24);
  ctx.translate(fx + Math.sin(f * 12.9) * sh, fy + Math.cos(f * 7.3) * sh + Math.sin(t * 5) * 3); const zz = z + 0.05 * k; ctx.scale(zz, zz); ctx.translate(-fx, -fy);
}
const bg = (cel, o) => backdrop(ctx, cel, W, H, o);
const hopY = (t, a, b, h) => -Math.sin(Math.PI * seg(t, a, b)) * h;
const sqAt = (t, t0, k = 0.28) => (t > t0 && t < t0 + 0.28 ? 1 - k * Math.sin(Math.PI * seg(t, t0, t0 + 0.28)) : 1);
const pop = (t, t0, x, y, f, d = 0.22) => { const k = popIn(t, t0, d, 2.8); if (k <= 0.001) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.translate(-x, -y); f(); ctx.restore(); };
const tag = (x, y, s) => plaque(ctx, x, y, 250, 70, [[s, '600 36px Jost']], { fill: '#FFF8E6', fillD: '#E4D6B0' });
const sparks = (t, t0, x, y, n = 5, r = 260) => { if (t < t0 || t > t0 + 0.45) return; const p = seg(t, t0, t0 + 0.45); for (let i = 0; i < n; i++) { const a = i * TAU / n; sparkle(ctx, x + Math.cos(a) * r * p, y + Math.sin(a) * r * p, 46 * (1 - p), { fill: '#FFFBEA' }); } };
function logo(t, t0, cy, w = 980) {
  const k = popIn(t, t0, 0.5, 1.8), a = (1 - eo(seg(t, t0, t0 + 0.5))) * -TAU; if (k <= 0) return;
  const b = t > M.showWord && t < M.showWord + 0.3 ? 1 + 0.08 * Math.sin(Math.PI * seg(t, M.showWord, M.showWord + 0.3)) : 1;
  ctx.save(); ctx.translate(540, cy); ctx.rotate(a); ctx.scale(k * b, k * b); draw(ctx, A.logo, 0, 0, { w, ay: 0.5 }); ctx.restore();
}

// ---------- scenes ----------
const S = {};
S.title = t => {
  ctx.save(); camera(t, lerp(1.15, 1, eo(seg(t, 0, 0.5)))); bg(A['bg-night']);
  const fp = seg(t, ...M.fly); if (fp > 0 && fp < 1) draw(ctx, A['hatz-spread'], lerp(-300, 1400, fp), 700, { w: 340, ay: 0.5, filter: 'brightness(0.05)', rot: Math.sin(t * 18) * 0.06 });
  if (t > M.beak) draw(ctx, A['hatz-grin'], 330, lerp(1900, 1420, eo(seg(t, M.beak, M.beak + 0.16))), { h: 680, sq: sqAt(t, M.beak + 0.16) });
  logo(t, 0.15, 1180);
  pop(t, M.kicker, 540, 330, () => title(ctx, 'Live from 66 million years ago...', 540, 360, 50, '#F6E7B0'));
  ctx.restore();
};
S.studio = t => {
  const pz = eo(seg(t, M.whip, M.whip + 0.25)); // snap-zoom onto the island painting
  ctx.save(); camera(t, lerp(1.1, 1, eo(seg(t, 5.2, 5.6))) + pz * 0.7, lerp(540, 720, pz), lerp(960, 470, pz)); bg(A['bg-studio']);
  const alive = t > M.alive, st = (t > M.stretch && t < M.stretch + 0.35) ? 1 + 0.22 * Math.sin(Math.PI * seg(t, M.stretch, M.stretch + 0.35)) : sqAt(t, M.alive);
  draw(ctx, A['hatz-grin'], 690, 1290, { h: 600, sq: st, filter: alive ? null : 'grayscale(1) brightness(1.15) contrast(0.9)' });
  sparks(t, M.alive, 690, 1000);
  if (t < M.whip) pop(t, M.name, 690, 1350, () => plaque(ctx, 690, 1350, 520, 150, [['HATZEGOPTERYX', '52px Slab'], ['thambema', '44px Oleo'], ['(HAT-seg-OP-ter-ix)', '600 28px Jost']]));
  pop(t, M.island, 720, 690, () => plaque(ctx, 720, 690, 330, 90, [['HAȚEG ISLAND', '36px Slab'], ['Late Maastrichtian', '600 24px Jost']]));
  ctx.restore();
  if (t > M.whip && t < M.whip + 0.2) speedLines(ctx, W, H, t, 1 - seg(t, M.whip, M.whip + 0.2));
};
S.fossils = t => {
  ctx.save(); camera(t, 1, 540, 1250); bg(A['bg-dig']);
  const spots = [[250, 1440, 170, -0.2], [850, 1430, 160, 0.3], [380, 1580, 150, 0.1], [740, 1600, 140, -0.05]];
  spots.forEach(([x, y, h, r], i) => { const t0 = M.frags[i] - 0.3, p = seg(t, t0, t0 + 0.3), f = FOSSILS[i]; if (p <= 0 || !f) return;
    draw(ctx, f, lerp(540, x, p), lerp(1380, y, p) - Math.sin(Math.PI * p) * 420, { h: i === 3 ? h * 0.7 : h, rot: r + (1 - p) * TAU, sq: sqAt(t, t0 + 0.3, 0.35) }); });
  if (t > M.skullW) tag(250, 1290, 'SKULL'); if (t > M.humerus) tag(740, 1470, 'HUMERUS');
  const pp = seg(t, M.paper[0], M.paper[0] + 0.35), out = seg(t, M.paper[1], M.paper[1] + 0.2);
  if (pp > 0 && out < 1) { ctx.save(); ctx.translate(540 - out * 900, 780 - out * 700); ctx.rotate((1 - eo(pp)) * TAU * 2.5 + 0.04 + out * 2); const k = eo(pp) * (1 - out * 0.5); ctx.scale(k, k);
    draw(ctx, A.newspaper, 0, 0, { h: 1000, ay: 0.5 }); const hh = 1000, ww = A.newspaper.w * hh / A.newspaper.h;
    text(ctx, 'THE DAILY FOSSIL', 0, -hh * 0.36, { font: '54px Slab', align: 'center', fill: HB.ink, maxW: ww * 0.7 });
    text(ctx, 'NEW GIANT NAMED!', 0, -hh * 0.25, { font: '70px Slab', align: 'center', fill: HB.red, maxW: ww * 0.7 });
    text(ctx, 'Romania, 2002', 0, -hh * 0.18, { font: '600 34px Jost', align: 'center', fill: HB.ink }); text(ctx, 'Buffetaut, Grigorescu & Csiki', 0, -hh * 0.135, { font: 'italic 500 28px Jost', align: 'center', fill: HB.ink, maxW: ww * 0.7 }); ctx.restore(); }
  ctx.restore();
};
S.numbers = t => {
  if (t < M.closeUp) {
    ctx.save(); camera(t, lerp(1.2, 1, eo(seg(t, M.walkIn[1], M.walkIn[1] + 0.3))), 540, 1100); bg(A['bg-town']);
    const k = A['hatz-spread'], w = 1060, hh = k.h * w / k.w, y = 1500 + hopY(t, M.walkIn[0], M.walkIn[1] + 0.1, 260) + (t < M.walkIn[0] + 0.05 ? 600 : 0);
    draw(ctx, k, 540, y, { w, sq: sqAt(t, M.walkIn[1] + 0.1) });
    draw(ctx, A.bus, 540, 1560, { w: 700 });
    tape(ctx, 20, 1060, y - hh * 0.92, '10–12 m', eo(seg(t, M.wingspan + 0.2, M.twelve)));
    ctx.restore(); return;
  }
  ctx.save(); camera(t, lerp(1.15, 1, eo(seg(t, M.closeUp, M.closeUp + 0.3))), 540, 1100); bg(A['bg-town'], { px: 200, z: 1.15 });
  const sc = t > M.scare, open = t > M.three;
  draw(ctx, sc ? A['mailman-jump'] : A['mailman-stand'], 190, 1560 + (sc ? hopY(t, M.scare, M.scare + 0.55, 160) : 0), { h: 600, sq: sc ? 1 : sqAt(t, M.closeUp) });
  draw(ctx, open ? A['hatz-head-open'] : A['hatz-head-closed'], 1110, 1180, { w: 820, ax: 1, ay: 0.5, sq: sqAt(t, M.three) });
  tape(ctx, 330, 1080, 1460, '3 m', eo(seg(t, M.skull, M.three)));
  ctx.restore();
};
S.skulls = t => {
  ctx.save(); camera(t, 1, 540, 1100); bg(A['bg-museum']);
  const scared = t > M.notThis + 0.1;
  draw(ctx, scared ? A['cousin-scared'] : A['cousin-stand'], 270, 1330, { h: 820, sq: sqAt(t, M.notThis + 0.1, 0.15) });
  const hp = seg(t, ...M.hopOn);
  if (hp > 0) draw(ctx, t > M.flex ? A['hatz-flex'] : A['hatz-grin'], lerp(1400, 790, eo(hp)), 1330 + hopY(t, ...M.hopOn, 300), { h: t > M.flex ? 600 : 470, flip: t > M.flex ? 1 : -1, sq: t > M.flex ? sqAt(t, M.flex) : sqAt(t, M.hopOn[1]) });
  sparks(t, M.flex, 760, 1000, 6, 220);
  pop(t, M.most, 270, 1420, () => plaque(ctx, 270, 1420, 380, 110, [['MOST AZHDARCHIDS', '34px Slab'], ['light, slender skull', '600 28px Jost']]));
  if (hp > 0.9) pop(t, M.hopOn[1] + 0.3, 800, 1420, () => plaque(ctx, 800, 1420, 380, 110, [['HATZEGOPTERYX', '36px Slab'], ['broad & heavy skull', '600 28px Jost']]));
  pop(t, M.xray, 330, 520, () => { draw(ctx, A['lens-hollow'], 330, 520, { h: 380, ay: 0.5 }); tag(330, 740, 'HOLLOW'); });
  pop(t, M.xray + 0.35, 790, 600, () => { draw(ctx, A['lens-spongy'], 790, 600, { h: 380, ay: 0.5 }); tag(790, 820, 'SPONGY'); });
  ctx.restore();
};
S.neck = t => {
  ctx.save(); camera(t, 1, 540, 1150); bg(A['bg-cliff']);
  const hit1 = t > M.rocks[0] + 0.25, hit2 = t > M.rocks[1];
  draw(ctx, hit1 ? A['cousin-crumpled'] : A['cousin-stand'], 280, 1560, { h: hit1 ? 520 : 900, sq: sqAt(t, M.rocks[0] + 0.25, 0.3) });
  draw(ctx, A['hatz-grin'], 760, 1560, { h: 560, flip: -1, sq: sqAt(t, M.rocks[1], 0.35) });
  const r1 = seg(t, M.rocks[0], M.rocks[0] + 0.25), r2 = seg(t, M.rocks[1] - 0.25, M.rocks[1]);
  if (r1 > 0 && !hit1) draw(ctx, A.boulder, 330, lerp(-200, 720, r1 * r1), { h: 160, ay: 0.5, rot: r1 * 3 });
  if (hit1) pop(t, M.rocks[0] + 0.25, 300, 900, () => burst(ctx, 300, 900, 110, 'CRUNCH!'));
  if (r2 > 0 && !hit2) draw(ctx, A.boulder, 700, lerp(-200, 1020, r2 * r2), { h: 200, ay: 0.5, rot: r2 * 3 });
  if (hit2) { const p = seg(t, M.rocks[1], M.rocks[1] + 0.6); draw(ctx, A.boulder, 700 + p * 600, 1020 - Math.sin(Math.PI * p * 0.8) * 500, { h: 200, ay: 0.5, rot: p * 10 }); pop(t, M.rocks[1], 820, 820, () => burst(ctx, 820, 820, 150, 'BONK!')); }
  const xi = seg(t, M.xrayNeck[0], M.xrayNeck[0] + 0.2), xo = seg(t, M.xrayNeck[1], M.xrayNeck[1] + 0.2);
  if (xi > 0 && xo < 1) { const y = lerp(-900, 1180, eo(xi)) - xo * 1600; draw(ctx, A.xray, 830, y - 380, { h: 470, ay: 0.5 }); pop(t, M.eme, 830, y - 110, () => tag(830, y - 110, 'EME 315')); }
  pop(t, M.halfSign, 760, 820, () => { if (t < M.rocks[1] - 0.3) plaque(ctx, 760, 820, 380, 90, [['HALF THE NECK!', '44px Slab']], { fill: HB.yellow, fillD: '#D9A92E' }); });
  ctx.restore();
};
S.island = t => {
  ctx.save(); camera(t, t > M.top ? lerp(1.14, 1.06, seg(t, M.top, M.top + 0.6)) : 1, 600, 1350); bg(A['bg-jungle']);
  const scared = t > M.top, ran = t > M.run, run = seg(t, M.run, M.run + 1.0);
  [[700, 300], [950, 270]].forEach(([x, h], i) => draw(ctx, ran ? A['titano-run'] : scared ? A['titano-scared'] : A['titano-graze'], x + run * run * 900, 1560 + (scared && !ran ? Math.sin(t * 60 + i) * 4 : 0), { h, sq: sqAt(t, M.top + i * 0.05, 0.2) }));
  const sn = seg(t, ...M.sneak), x = lerp(-450, 220, sn) + run * 140;
  draw(ctx, scared ? A['hatz-loom'] : A['hatz-tiptoe'], x, 1580 + (scared ? 0 : -Math.abs(Math.sin(t * 7)) * 16), { h: scared ? 700 : 520, sq: sqAt(t, M.top, 0.2) });
  if (ran) for (let i = 0; i < 4; i++) { ctx.save(); ctx.globalAlpha = 1 - run; ctx.fillStyle = '#EAD9B4'; ctx.beginPath(); ctx.arc(640 + run * 700 - i * 80, 1540 - i * 6, 50 + i * 14, 0, TAU); ctx.fill(); ctx.restore(); }
  ctx.restore();
};
S.signoff = t => {
  if (t < M.logo) {
    ctx.save(); camera(t, 1, 540, 1100); bg(A['bg-studio']);
    draw(ctx, A['hatz-wave'], 690, 1290 + hopY(t, M.popIn - 0.3, M.popIn, 320) + (t < M.popIn - 0.3 ? 900 : 0), { h: 600, flip: -1, sq: sqAt(t, M.popIn) });
    pop(t, M.thatsShow, 540, 380, () => title(ctx, "THAT'S OUR SHOW!", 540, 400, 74, HB.yellow));
    ctx.restore(); return;
  }
  ctx.save(); camera(t, lerp(1.15, 1, eo(seg(t, M.logo, M.logo + 0.4)))); bg(A['bg-night']);
  const up = eo(seg(t, M.logo + 0.4, M.logo + 0.6));
  draw(ctx, t > M.wink ? A['hatz-wave'] : A['hatz-grin'], 330, lerp(2700, 1420, up), { h: 680, sq: sqAt(t, M.wink, 0.15) });
  logo(t, M.logo, 1180);
  pop(t, M.nextTime, 540, 330, () => title(ctx, 'See you next time!', 540, 360, 80, '#F6E7B0'));
  ctx.restore();
};

// ---------- transitions + frame ----------
function frame(t) {
  let i = CUTS.length - 1; while (i > 0 && t < CUTS[i].at) i--;
  const c = CUTS[i], lt = t - c.at, d = 0.25;
  if (i > 0 && lt < d && c.in !== 'cut') {
    const p = eo(lt / d); S[CUTS[i - 1].scene](c.at - 0.01);
    ctx.save();
    if (c.in === 'iris') irisClip(ctx, 540, 960, p * 1250); else if (c.in === 'zip') ctx.translate(lerp(W, 0, p), 0); else { ctx.beginPath(); ctx.rect(-60, -60, (W + 120) * p, H + 120); ctx.clip(); }
    S[c.scene](t); ctx.restore(); if (c.in === 'iris') ctx.restore(); if (c.in === 'zip') speedLines(ctx, W, H, t, 1 - p); return;
  }
  S[c.scene](t);
}
window.renderFrame = t => {
  begin(); const tt = twos(t, 12); setClock(tt);
  ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
  ctx.save(); const [wx, wy] = weave(t); ctx.translate(wx, wy);
  frame(tt);
  let cap = null; for (const [at, s] of CAPS) if (tt >= at) cap = s;
  if (cap) caption(ctx, cap, 1700);
  ctx.restore();
  begin(); oldFilm(ctx, W, H, t, 0.6); tvStatic(ctx, W, H, t, 1 + 3 * Math.max(0, 1 - t / 0.7) + 3 * seg(t, M.tvOff[0] - 0.3, M.tvOff[0]));
  if (t < M.tvOn[1]) crt(ctx, W, H, seg(t, ...M.tvOn));
  if (t > M.tvOff[0]) crt(ctx, W, H, seg(t, ...M.tvOff), true);
  if (t > M.tvOff[1] + 0.12) { begin(); ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H); }
};
