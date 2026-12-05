// Prehistoric cast + props for the 2D cel engine (bucket-shared/toon2d.js), 1960s TV-cartoon look.
// Everything draws in the current ctx transform; (x, y) is the foot / centre point, s is a scale (1 = model size).
import { shape, ink, spline, ellipse, xform, star, sparkle, text, PAL, rrect, TAU, rect } from './toon2d.js';

export const TV = { // brighter 60s TV palette on cream (the style's §3 change)
  cream: '#F6ECD6', creamD: '#E9DABA', ink: '#2B2420',
  teal: '#1FA6A0', tealD: '#137A76', tealL: '#7FD3CB',
  tang: '#F2762E', tangD: '#C85A1D', tangL: '#F8A96E',
  mustard: '#F0B92F', mustardD: '#C8921A', mustardL: '#F7D879',
  rasp: '#D93A6A', raspD: '#A8264F', raspL: '#EE8FAB',
  sky: '#8FC9E8', leaf: '#6BAF4B', leafD: '#4A8634', bone: '#F4E6C4', boneD: '#D8C190', sand: '#E9C98A',
};
const P = (pts, x, y, s, flip = 1, a = 0) => xform(pts.map(([u, v]) => [u * flip, v]), x, y, a, s);

// ---------- Hatzegopteryx: a giant azhdarchid standing on all fours, side view facing right ----------
// o.step (0..1 walk phase), o.look (-1..1 head pitch), o.mouth (0..1), o.flip (-1 faces left)
export function hatz(ctx, x, y, s = 1, o = {}) {
  const { step = 0, look = 0, mouth = 0, flip = 1, seed = 40 } = o;
  const sw = Math.sin(step * TAU), bob = Math.abs(Math.cos(step * TAU)) * 6;
  const by = y - 330 * s - bob * s;
  const W = (p, a = 0) => P(p, x, by, s, flip, a);
  // far limbs (darker)
  shape(ctx, W([[150, -20], [210, 60], [235 - sw * 30, 330 + bob], [205 - sw * 30, 330 + bob], [175, 80], [120, 10]]), { fill: TV.raspD, line: 4, seed: seed + 1 });
  shape(ctx, W([[-90, 40], [-110, 160], [-80 + sw * 25, 330 + bob], [-110 + sw * 25, 330 + bob], [-140, 160], [-130, 40]]), { fill: TV.raspD, line: 4, seed: seed + 2 });
  // folded wing (the long forelimb with the membrane tucked)
  shape(ctx, W(spline([[60, -40], [190, -70], [260, -20], [250 + sw * 25, 330 + bob], [218 + sw * 25, 330 + bob], [215, 40], [110, 60], [40, 30]], true, 6)), { fill: TV.rasp, line: 4.5, seed: seed + 3, shade: [{ pts: W([[110, 60], [215, 40], [218, 200], [150, 90]]), color: TV.raspD, alpha: 0.5 }] });
  // body
  shape(ctx, W(spline([[-170, 20], [-120, -60], [40, -80], [150, -40], [140, 60], [-20, 90], [-160, 80]], true, 8)), { fill: TV.mustard, line: 4.5, seed: seed + 4, shade: [{ pts: W([[-160, 60], [140, 40], [140, 90], [-160, 90]]), color: TV.mustardD, alpha: 0.6 }] });
  // near hind leg
  shape(ctx, W([[-60, 40], [-30, 170], [-50 - sw * 25, 330 + bob], [-10 - sw * 25, 330 + bob], [10, 170], [0, 40]]), { fill: TV.mustard, line: 4, seed: seed + 5 });
  // short, thick neck + huge head
  const ha = -0.25 + look * 0.35, nx = 160, ny = -60;
  shape(ctx, W(spline([[100, -40], [nx + 20, ny - 150], [nx + 110, ny - 170], [nx + 90, ny - 70], [170, 20]], true, 6)), { fill: TV.mustard, line: 4.5, seed: seed + 6 });
  const H = pts => P(pts, x + (nx + 90) * s * flip, by + (ny - 150) * s, s, flip, ha * flip);
  const jaw = mouth * 0.25;
  shape(ctx, H([[-50, -40], [40, -70], [380, -6], [400, 0], [40, 20], [-40, 40]]), { fill: TV.tang, line: 4.5, seed: seed + 7 });
  shape(ctx, P([[-40, 20], [380, 4 + jaw * 400], [40, 50]], x + (nx + 90) * s * flip, by + (ny - 150) * s, s, flip, ha * flip), { fill: TV.tangD, line: 4, seed: seed + 8 });
  // crest + eye
  shape(ctx, H([[-50, -40], [-120, -110], [-10, -60]]), { fill: TV.rasp, line: 3.5, seed: seed + 9 });
  shape(ctx, H(ellipse(20, -20, 22, 22, 20)), { fill: TV.cream, line: 3.5, seed: seed + 10 });
  shape(ctx, H(ellipse(26, -18, 9, 11, 14)), { fill: TV.ink, line: 0, off: [0, 0] });
  ink(ctx, H([[-6, -50], [40, -46]]), 5, { seed: seed + 11 }); // stern brow
}

// ---------- dwarf titanosaur (small sauropod), side view facing right ----------
// o.look 0..1 (head up, nervous), o.sweat 0..1, o.shake px
export function titano(ctx, x, y, s = 1, o = {}) {
  const { look = 0, sweat = 0, shake = 0, seed = 60, step = 0, flip = 1, color = TV.teal } = o;
  const jx = x + Math.sin(step * 40) * shake, by = y - 110 * s;
  const W = pts => P(pts, jx, by, s, flip);
  for (const [lx, d] of [[-60, 1], [50, -1]]) shape(ctx, W([[lx - 18, 0], [lx + 18, 0], [lx + 16 + d * Math.sin(step * TAU) * 6, 110], [lx - 16 + d * Math.sin(step * TAU) * 6, 110]]), { fill: TV.tealD, line: 3.5, seed: seed + lx });
  shape(ctx, W(spline([[-170, -10], [-110, -50], [40, -70], [110, -20], [90, 40], [-60, 50], [-140, 20]], true, 8)), { fill: color, line: 4, seed: seed + 1, shade: [{ pts: W([[-150, 25], [100, 15], [100, 55], [-150, 55]]), color: TV.tealD, alpha: 0.5 }] });
  for (const [lx, d] of [[-80, -1], [30, 1]]) shape(ctx, W([[lx - 18, 10], [lx + 18, 10], [lx + 16 + d * Math.sin(step * TAU) * 6, 110], [lx - 16 + d * Math.sin(step * TAU) * 6, 110]]), { fill: color, line: 3.5, seed: seed + 3 + lx });
  // neck + head turning up as look grows
  const hx = 150 + 10 * look, hy = -140 - 60 * look;
  shape(ctx, W(spline([[60, -50], [120, -90], [hx - 10, hy + 20], [hx + 20, hy + 40], [130, -40], [100, -10]], true, 6)), { fill: color, line: 4, seed: seed + 5 });
  shape(ctx, W(ellipse(hx + 15, hy, 34, 22, 20, 0, TAU, -0.5 * look)), { fill: color, line: 4, seed: seed + 6 });
  shape(ctx, W(ellipse(hx + 20, hy - 6, 11, 14, 14)), { fill: TV.cream, line: 3, seed: seed + 7 });
  shape(ctx, W(ellipse(hx + 22 + 2 * look, hy - 10 - 4 * look, 5, 6, 10)), { fill: TV.ink, line: 0, off: [0, 0] });
  if (sweat > 0) for (const [dx, dy] of [[-30, -30], [50, -40]]) shape(ctx, W(spline([[hx + dx, hy + dy - 18 * sweat], [hx + dx + 8 * sweat, hy + dy], [hx + dx, hy + dy + 6], [hx + dx - 8 * sweat, hy + dy]], true, 4)), { fill: TV.tealL, line: 2.5, seed: seed + dx });
}

// ---------- skulls (side view, facing right). kind 'light' (strutty) | 'beefy' ----------
export function skull(ctx, x, y, s = 1, kind = 'beefy', o = {}) {
  const { seed = 80, glow = 0 } = o, W = pts => P(pts, x, y, s);
  if (kind === 'light') {
    const out = [[-150, -10], [-120, -60], [-40, -70], [330, -6], [340, 0], [-40, 30], [-140, 30]];
    shape(ctx, W(out), { fill: TV.bone, line: 3, seed, breaks: 0.25 });
    // big openings + thin struts
    for (const [cx, cy, rx, ry] of [[-90, -20, 34, 26], [-10, -20, 40, 20], [90, -12, 70, 12], [200, -5, 60, 6]]) shape(ctx, W(ellipse(cx, cy, rx, ry, 18)), { fill: TV.teal, line: 2.5, seed: seed + cx });
  } else {
    const out = [[-160, -20], [-130, -95], [-30, -110], [330, -16], [350, 0], [330, 16], [-30, 70], [-150, 60]];
    shape(ctx, W(out), { fill: TV.bone, line: 6, seed, shade: [{ pts: W([[-150, 30], [330, 6], [330, 16], [-30, 70], [-150, 60]]), color: TV.boneD, alpha: 0.8 }] });
    shape(ctx, W(ellipse(-80, -30, 28, 22, 16)), { fill: TV.tang, line: 4, seed: seed + 1 });
    shape(ctx, W(ellipse(20, -20, 26, 14, 14)), { fill: TV.tang, line: 4, seed: seed + 2 });
    // muscle scars: thick hatch marks on the back of the skull
    for (let i = 0; i < 5; i++) ink(ctx, W([[-150 + i * 16, -60 - i * 4], [-130 + i * 16, -20 - i * 4]]), 5, { seed: seed + 10 + i, color: TV.raspD });
  }
  if (glow > 0) sparkle(ctx, x + 330 * s, y - 20 * s, 40 * glow * s, { fill: TV.cream });
}

// bone cross-section in a round call-out: 'hollow' (thin wall) or 'spongy' (honeycomb)
export function boneSection(ctx, x, y, r, kind = 'hollow', seed = 90) {
  shape(ctx, ellipse(x, y, r, r, 40), { fill: TV.bone, line: 5, seed });
  if (kind === 'hollow') shape(ctx, ellipse(x, y, r * 0.8, r * 0.8, 36), { fill: TV.tealD, line: 3, seed: seed + 1 });
  else for (let i = 0; i < 26; i++) { const a = i * 2.39996, d = Math.sqrt(i / 26) * r * 0.78, rr = r * (0.09 + 0.05 * Math.sin(i * 7)); shape(ctx, ellipse(x + Math.cos(a) * d, y + Math.sin(a) * d, rr, rr * 0.8, 10), { fill: TV.tangD, line: 2, seed: seed + i, grain: 0 }); }
}

// neck vertebra (side view), glow 0..1
export function vertebra(ctx, x, y, s = 1, o = {}) {
  const { glow = 0, seed = 100 } = o, W = pts => P(pts, x, y, s);
  if (glow > 0) { star(ctx, x, y, 260 * s * (0.9 + 0.1 * glow), { n: 12, inner: 0.6, fill: TV.mustardL, alpha: glow }); }
  shape(ctx, W(spline([[-170, -40], [-120, -70], [120, -70], [170, -40], [180, 40], [120, 60], [-120, 60], [-180, 40]], true, 6)), { fill: TV.bone, line: 6, seed, shade: [{ pts: W(rect(-180, 25, 360, 40)), color: TV.boneD, alpha: 0.7 }] });
  shape(ctx, W([[-60, -65], [-20, -140], [30, -140], [60, -65]]), { fill: TV.bone, line: 5, seed: seed + 1 });
  shape(ctx, W(ellipse(0, -5, 34, 22, 16)), { fill: TV.tangD, line: 3.5, seed: seed + 2 });
}

// ---------- the host: a held drawing (not animated). Bow tie, pith helmet, pointer. ----------
export function host(ctx, x, y, s = 1, seed = 120) {
  const W = pts => P(pts, x, y, s);
  shape(ctx, W([[-60, 0], [-50, -170], [50, -170], [60, 0]]), { fill: '#3B4766', line: 4, seed }); // trousers
  shape(ctx, W(spline([[-90, -160], [-80, -330], [80, -330], [90, -160]], true, 4)), { fill: TV.tealD, line: 4, seed: seed + 1 }); // jacket
  shape(ctx, W([[-22, -330], [22, -330], [10, -250], [-10, -250]]), { fill: TV.cream, line: 3, seed: seed + 2 }); // shirt
  shape(ctx, W([[-36, -320], [0, -306], [36, -320], [36, -290], [0, -304], [-36, -290]]), { fill: TV.rasp, line: 3.5, seed: seed + 3 }); // bow tie
  shape(ctx, W(spline([[-60, -340], [-70, -430], [0, -470], [80, -440], [110, -400], [60, -340]], true, 6)), { fill: '#F2C7A0', line: 4, seed: seed + 4 }); // egg head + nose
  shape(ctx, W(ellipse(10, -405, 8, 10, 12)), { fill: TV.ink, line: 0, off: [0, 0] });
  ink(ctx, W(spline([[-10, -370], [20, -360], [50, -372]], false, 6)), 4, { seed: seed + 5 }); // smile
  shape(ctx, W(spline([[-95, -455], [-60, -540], [40, -545], [90, -460]], true, 6)), { fill: TV.sand, line: 4, seed: seed + 6 }); // helmet
  shape(ctx, W([[-120, -455], [120, -462], [118, -440], [-118, -435]]), { fill: TV.sand, line: 4, seed: seed + 7 });
  shape(ctx, W([[80, -300], [180, -380], [190, -370], [92, -285]]), { fill: TV.tealD, line: 4, seed: seed + 8 }); // arm up
  ink(ctx, W([[185, -375], [300, -520]]), 6, { seed: seed + 9, color: TV.tangD }); // pointer
}

// ---------- props ----------
export function bus(ctx, x, y, w, seed = 140) { // school bus silhouette, (x,y) = bottom-left
  const h = w * 0.34, W = pts => pts.map(([u, v]) => [x + u * w, y - v * h]);
  shape(ctx, W([[0, 0.15], [0, 0.95], [0.82, 1], [0.86, 0.6], [1, 0.55], [1, 0.15]]), { fill: TV.mustard, line: 4, seed });
  for (let i = 0; i < 5; i++) shape(ctx, W(rect(0.05 + i * 0.15, 0.55, 0.11, 0.3)), { fill: TV.sky, line: 2.5, seed: seed + i });
  for (const u of [0.2, 0.8]) shape(ctx, ellipse(x + u * w, y - h * 0.12, h * 0.17, h * 0.17, 16), { fill: TV.ink, line: 0 });
}
export function person(ctx, x, y, h, color = TV.ink, seed = 150) { // simple grown-up silhouette, feet at (x,y)
  const s = h / 180, W = pts => P(pts, x, y, s);
  shape(ctx, W(ellipse(0, -160, 18, 20, 16)), { fill: color, line: 0 });
  shape(ctx, W([[-26, -138], [26, -138], [30, -70], [18, 0], [4, 0], [0, -60], [-4, 0], [-18, 0], [-30, -70]]), { fill: color, line: 0, seed });
}
export function fragment(ctx, x, y, s, rot, kind = 0, seed = 160) { // jagged fossil scraps: 0..2 skull bits, 3 humerus
  const shapes = [[[-60, -30], [40, -50], [70, 0], [20, 30], [-50, 25]], [[-40, -20], [50, -30], [60, 20], [-30, 35], [-55, 5]], [[-70, -10], [-20, -40], [60, -20], [40, 25], [-40, 30]],
    spline([[-120, -16], [-90, -34], [90, -14], [120, -30], [128, 10], [90, 14], [-90, 18], [-124, 28]], true, 4)];
  const pts = xform(shapes[kind], x, y, rot, s);
  shape(ctx, pts, { fill: TV.bone, line: 5, seed, shade: [{ pts: xform([[-130, 8], [130, 4], [130, 40], [-130, 40]], x, y, rot, s), color: TV.boneD, alpha: 0.7 }] });
  for (let i = 0; i < 3; i++) ink(ctx, xform([[-30 + i * 25, -10], [-20 + i * 25, 6]], x, y, rot, s), 2.5, { seed: seed + i, color: TV.boneD });
}
export function islandMap(ctx, x, y, s = 1, seed = 170) {
  shape(ctx, P(rrect(-170, -120, 340, 240, 26), x, y, s), { fill: TV.sky, line: 4, seed });
  shape(ctx, P(spline([[-90, -40], [-20, -80], [80, -50], [110, 20], [30, 70], [-80, 50]], true, 6), x, y, s), { fill: TV.leaf, line: 4, seed: seed + 1 });
  star(ctx, x + 10 * s, y - 5 * s, 22 * s, { n: 5, inner: 0.45, fill: TV.rasp });
}
// a fern frond and a palm-like cycad for the island pan
export function fern(ctx, x, y, s = 1, seed = 180, color = TV.leafD) {
  for (let i = -3; i <= 3; i++) { const a = -Math.PI / 2 + i * 0.32; shape(ctx, xform(spline([[0, 0], [60, -14], [150, 0], [60, 14]], true, 4), x, y, a, s), { fill: color, line: 3, seed: seed + i }); }
}
export function caption(ctx, str, y, a = 1) { // cream caption card (Jost 500), bottom-centre
  ctx.save(); ctx.globalAlpha *= a; ctx.font = '600 46px Jost';
  const w = Math.min(980, ctx.measureText(str).width + 70);
  shape(ctx, rrect(540 - w / 2, y - 50, w, 88, 22), { fill: TV.cream, line: 4, seed: 190, grain: 0.15 });
  text(ctx, str, 540, y + 10, { font: '600 46px Jost', align: 'center', fill: TV.ink, maxW: 930 });
  ctx.restore();
}
