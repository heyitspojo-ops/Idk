// Saturday-morning TV-cartoon kit (late-60s/70s limited animation) on top of bucket-shared/toon2d.js:
// painted backdrops (soft, textured, no outlines, cached once) + flat cel characters with a thick, even black outline.
// Characters draw in LOCAL units: (x, y) = point between the feet, s = scale, flip -1 faces left.
import { REG, shape, ink, spline, ellipse, rect, rrect, path, pat, rng, TAU, text, xform, starPts } from './toon2d.js';

export const HB = {
  ink: '#1A1512',
  // backdrop paints
  night: '#2A2350', nightL: '#4B3D7A', dusk: '#7A4E86', moon: '#F4E7B0', mist: '#9E8FC4', cliff: '#1E1838', cliffL: '#2F2650',
  wall: '#5E7A6A', wallD: '#3F5A4C', wood: '#7A4A2E', woodD: '#55311D', marble: '#CFC6B0', spot: '#F7EBC0',
  sky: '#8CC6E0', skyL: '#C9E6EE', grass: '#6E9E4A', grassD: '#4C7634', dirt: '#8A5E3C', dirtD: '#5E3E26', road: '#6B6A70',
  jungle: '#2F5A3A', jungleL: '#4D7F4A', sunset: '#F0A35E', sand: '#D9B57A',
  // cel paints
  hatz: '#E89A3C', hatzD: '#B86E22', beak: '#F2D35B', beakD: '#C9A83A', crest: '#C8423C', cous: '#4FA8A0', cousD: '#327A74',
  titano: '#8BBF5A', titanoD: '#5F8E3A', white: '#FFFDF4', bone: '#F1E4C2', boneD: '#CDB98A', skin: '#F3C49A', uniform: '#3E5C9A', uniformD: '#2B4374',
  red: '#D9443A', yellow: '#F6C945', teal: '#2FA39A',
};

// ---------- painted backdrops (cache each into an OffscreenCanvas once) ----------
export function backdrop(w, h, paint, tex = true) {
  const c = new OffscreenCanvas(w, h), g = c.getContext('2d'); paint(g, w, h);
  if (!tex) return c; // overlays (foreground bushes) stay clean so they don't haze the frame
  g.globalCompositeOperation = 'multiply'; g.globalAlpha = 0.35; g.fillStyle = pat(g, 'dk'); g.fillRect(0, 0, w, h); // dry-brush tooth
  g.globalCompositeOperation = 'overlay'; g.globalAlpha = 0.4; g.fillStyle = pat(g, 'pf'); g.fillRect(0, 0, w, h);
  g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; return c;
}
export const grad = (g, y0, y1, stops, x0 = 0, x1 = 0) => { const gr = g.createLinearGradient(x0, y0, x1, y1); stops.forEach((c, i) => gr.addColorStop(i / (stops.length - 1), c)); return gr; };
// soft painted shape: blurred edge + darker wash at the bottom
export function paint(g, pts, color, o = {}) {
  const { soft = 2.5, wash = null, alpha = 1 } = o;
  g.save(); g.globalAlpha = alpha; g.filter = `blur(${soft}px)`; path(g, pts); g.fillStyle = color; g.fill();
  if (wash) { const [x0, y0, , y1] = bb(pts); g.clip(); g.fillStyle = grad(g, y0, y1, ['rgba(0,0,0,0)', wash]); g.fillRect(x0 - 20, y0, 9999, y1 - y0 + 20); }
  g.restore();
}
const bb = pts => { let a = 1e9, b = 1e9, c = -1e9, d = -1e9; for (const [x, y] of pts) { a = Math.min(a, x); b = Math.min(b, y); c = Math.max(c, x); d = Math.max(d, y); } return [a, b, c, d]; };
export function glow(g, x, y, r, color, a = 0.5) { const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, color); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.save(); g.globalAlpha = a; g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r); g.restore(); }
// a wobbly ridge line from x0..x1 around y (hills, cliffs, treelines)
export function ridge(x0, x1, y, amp, seed, base = 2400, step = 60) { const R = rng(seed), pts = [[x0, base]]; for (let x = x0; x <= x1 + step; x += step) pts.push([x, y + (R() - 0.5) * 2 * amp]); pts.push([x1 + step, base]); return spline(pts.slice(1, -1), false, 4).concat([[x1 + step, base], [x0, base]]); }

// ---------- cel drawing in local units ----------
let K = 1; // current character scale (keeps the outline an even ~6 px on screen)
export const LINE = 8;
export function cel(ctx, pts, fill, o = {}) { shape(ctx, pts, { fill, line: (o.lw ?? LINE) / K, lineColor: HB.ink, off: [0, 0], grain: 0.06, breaks: 0, wob: 0.12, seed: o.seed ?? 1, shade: o.shade }); }
export const line = (ctx, pts, w = LINE, color = HB.ink) => ink(ctx, pts, w / K, { color, taper: false, wob: 0.1 });
export function local(ctx, x, y, s, flip, f, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s * flip, s); const k = K; K = s; f(); K = k; ctx.restore(); }
REG.on = false; // clean registered cels in this look

// eye: white + pupil (look [-1..1, -1..1]) + upper lid (0 open .. 1 shut) + brow (angle, lift)
export function eye(ctx, x, y, rx, ry, o = {}) {
  const { look = [0.3, 0], lid = 0, lidColor = HB.hatz, brow = null, wide = 1 } = o;
  const RX = rx * wide, RY = ry * wide;
  cel(ctx, ellipse(x, y, RX, RY, 28), HB.white, { lw: 4.5 });
  const pr = Math.min(RX, RY) * (wide > 1.2 ? 0.28 : 0.42);
  cel(ctx, ellipse(x + look[0] * (RX - pr * 1.1), y + look[1] * (RY - pr * 1.1), pr, pr * 1.15, 16), HB.ink, { lw: 0.1 });
  if (lid > 0) cel(ctx, [[x - RX - 3, y - RY - 3], [x + RX + 3, y - RY - 3], [x + RX + 3, y - RY + 2 * RY * lid], [x - RX - 3, y - RY + 2 * RY * lid]].map(([a, b]) => [a, Math.min(b, y + RY)]), lidColor, { lw: 4.5 });
  if (brow) { const [ang, lift] = brow; line(ctx, xform([[-RX, 0], [RX, 0]], x, y - RY - 14 - lift, ang), 7); }
}

// ---------- Hatzegopteryx: the star. Beefy cartoon azhdarchid, side view facing right ----------
// pose: 'stand' | 'tiptoe' | 'spread' | 'flex' | 'statue';  o.mouth 0..1, o.look [x,y], o.lid, o.brow [ang,lift], o.wide (scared/surprised eyes), o.step walk phase, o.grin
export function hatz(ctx, x, y, s = 1, o = {}) {
  const { pose = 'stand', mouth = 0, look = [0.4, 0], lid = 0, brow = [0.15, 0], wide = 1, step = 0, grin = 0, sq = 1, flip = 1, neckX = 0 } = o;
  local(ctx, x, y, s, flip, () => {
    ctx.scale(1 / Math.sqrt(sq), sq); // squash & stretch around the feet
    const tip = pose === 'tiptoe' ? 50 : 0, sw = Math.sin(step * TAU), by = -270 - tip, C = HB.hatz, ty = -tip * 0.4;
    const leg = (x0, dx, c, sd) => { cel(ctx, [[x0 - 24, by + 40], [x0 + 24, by + 40], [x0 + 20 + dx, -30 + ty], [x0 - 18 + dx, -30 + ty]], c, { seed: sd }); cel(ctx, ellipse(x0 + 14 + dx, -20 + ty, 54, 22, 20), HB.beakD, { seed: sd + 1 }); };
    const arm = (x0, dx, c, sd) => { cel(ctx, spline([[x0 - 40, by - 40], [x0 + 20, by - 50], [x0 + 70 + dx, -24], [x0 + 30 + dx, -24], [x0 - 30, by + 30]], true, 5), c, { seed: sd }); cel(ctx, ellipse(x0 + 56 + dx, -16, 38, 16, 14), HB.beakD, { seed: sd + 1 }); };
    // far limbs (shadow colour)
    leg(-90, sw * 22, HB.hatzD, 2);
    if (pose === 'spread') cel(ctx, spline([[0, by - 60], [-200, by - 300], [-470, by - 380], [-380, by - 210], [-180, by - 90]], true, 6), HB.hatzD, { seed: 3 });
    else arm(100, -sw * 22, HB.hatzD, 3);
    // body: one round, beefy bean
    cel(ctx, spline([[-170, by + 10], [-120, by - 90], [40, by - 110], [150, by - 50], [140, by + 60], [-10, by + 100], [-150, by + 80]], true, 8), C,
      { seed: 4, shade: { pts: [[-180, by + 50], [170, by + 30], [170, by + 140], [-180, by + 140]], color: HB.hatzD, alpha: 0.55 } });
    leg(-40, -sw * 22, C, 5);
    if (pose === 'spread') cel(ctx, spline([[60, by - 60], [260, by - 300], [520, by - 390], [420, by - 210], [210, by - 90]], true, 6), C, { seed: 7, shade: { pts: [[200, by - 160], [520, by - 390], [420, by - 210]], color: HB.hatzD, alpha: 0.5 } });
    else if (pose === 'flex') { cel(ctx, [[60, by - 40], [170, by - 70], [200, by - 180], [160, by - 190], [130, by - 90], [50, by - 70]], C, { seed: 7 }); cel(ctx, ellipse(165, by - 105, 50, 36, 16, 0, TAU, -0.6), C, { seed: 8 }); }
    else arm(150, sw * 22, C, 7);
    const body = [0, by];
    // short, thick neck + head
    const hx = 150 + neckX, hy = body[1] - 200;
    cel(ctx, spline([[60, body[1] - 60], [hx - 70, hy + 40], [hx + 40, hy + 30], [130, body[1] + 10]], true, 6), C, { seed: 10 });
    const jaw = mouth * 0.38;
    cel(ctx, xform([[0, 0], [300, -10], [330, 0], [300, 30], [0, 40]], hx + 40, hy + 20, jaw), HB.beakD, { seed: 11 });   // lower jaw
    if (mouth > 0.2) cel(ctx, xform([[10, 6], [260, 0], [10, 30]], hx + 40, hy + 22, jaw * 0.5), HB.red, { lw: 3 });
    cel(ctx, [[hx - 10, hy - 60], [hx + 60, hy - 40], [hx + 390, hy + 14], [hx + 60, hy + 26], [hx - 20, hy + 10]], HB.beak, { seed: 12 }); // upper beak
    cel(ctx, [[hx - 70, hy - 50], [hx - 210, hy - 150], [hx - 40, hy - 90]], HB.crest, { seed: 13 }); // crest
    cel(ctx, ellipse(hx - 20, hy - 10, 90, 80, 28), C, { seed: 14 }); // cranium
    cel(ctx, ellipse(hx - 40, hy + 20, 38, 28, 16), HB.hatzD, { lw: 3.5 }); // jaw muscle (scar bump)
    eye(ctx, hx + 10, hy - 30, 32, 38, { look, lid, brow, wide, lidColor: C });
    if (grin > 0) line(ctx, spline([[hx + 50, hy + 22], [hx + 140, hy + 40 + 20 * grin], [hx + 230, hy + 24]], false, 6), 5);
  });
}

// ---------- the skinny cousin (generic big azhdarchid): lanky, long thin neck ----------
// o.neck length, o.crumple 0..1 (accordion), o.wide, o.look, o.mouth
export function cousin(ctx, x, y, s = 1, o = {}) {
  const { neck = 420, crumple = 0, look = [0.4, 0], wide = 1, brow = [-0.2, 4], mouth = 0, flip = 1, step = 0 } = o;
  local(ctx, x, y, s, flip, () => {
    const sw = Math.sin(step * TAU), by = -330;
    for (const [lx, d, c] of [[-30, 1, HB.cousD], [20, -1, HB.cous]]) cel(ctx, [[lx - 10, by + 40], [lx + 14, by + 40], [lx + 10 + d * sw * 15, -20], [lx - 8 + d * sw * 15, -20]], c, { seed: lx });
    for (const [lx, d] of [[-30, 1], [20, -1]]) cel(ctx, ellipse(lx + 14 + d * sw * 15, -12, 34, 13, 14), HB.beakD, { seed: lx + 3 });
    cel(ctx, spline([[-110, by], [-60, by - 60], [70, by - 60], [100, by + 10], [-40, by + 60]], true, 8), HB.cous, { seed: 20 });
    cel(ctx, [[60, by - 20], [90, by - 10], [150 - sw * 15, -20], [124 - sw * 15, -20]], HB.cous, { seed: 21 });
    // neck: zig-zag when crumpled
    const L = neck * (1 - 0.7 * crumple), n = 8, pts = [];
    for (let i = 0; i <= n; i++) pts.push([70 + (i % 2 ? 1 : -1) * 40 * crumple * (i > 0 && i < n ? 1 : 0), by - 40 - L * i / n]);
    line(ctx, pts, 30, HB.ink); line(ctx, pts, 30 - 2 * LINE, HB.cous);
    const hx = 70, hy = by - 40 - L;
    cel(ctx, xform([[0, 0], [190, 4], [0, 22]], hx + 20, hy + 10, mouth * 0.3), HB.beakD, { seed: 22 });
    cel(ctx, [[hx - 20, hy - 26], [hx + 230, hy + 4], [hx - 10, hy + 14]], HB.beak, { seed: 23 });
    cel(ctx, ellipse(hx, hy - 8, 40, 34, 20), HB.cous, { seed: 24 });
    eye(ctx, hx + 6, hy - 14, 18, 22, { look, wide, brow, lidColor: HB.cous });
  });
}

// ---------- dwarf titanosaur: small, round and nervous ----------
export function titano(ctx, x, y, s = 1, o = {}) {
  const { look = [0.5, -0.2], wide = 1, sweat = 0, run = 0, step = 0, flip = 1, up = 0, seed = 40 } = o;
  local(ctx, x, y, s, flip, () => {
    const by = -120;
    if (run > 0) { for (let i = 0; i < 2; i++) { const a = step * 30 + i * Math.PI; ink(ctx, ellipse(-40 + i * 80, -40, 45, 35, 20), 5 / K, { color: HB.ink, closed: true }); } } // leg-spin blur
    else for (const [lx, c] of [[-60, HB.titanoD], [40, HB.titanoD], [-40, HB.titano], [60, HB.titano]]) cel(ctx, rect(lx - 18, by + 40, 36, 82), c, { seed: seed + lx });
    cel(ctx, spline([[-170, by + 10], [-110, by - 50], [50, by - 60], [120, by - 10], [90, by + 60], [-80, by + 70], [-150, by + 40]], true, 8), HB.titano, { seed: seed + 1, shade: { pts: rect(-180, by + 40, 320, 40), color: HB.titanoD, alpha: 0.6 } });
    const hx = 150 + 20 * up, hy = by - 110 - 60 * up;
    cel(ctx, spline([[60, by - 40], [hx - 20, hy + 30], [hx + 20, hy + 50], [110, by]], true, 6), HB.titano, { seed: seed + 2 });
    cel(ctx, ellipse(hx + 20, hy, 52, 40, 22), HB.titano, { seed: seed + 3 });
    eye(ctx, hx + 30, hy - 12, 17, 20, { look, wide, lidColor: HB.titano, brow: wide > 1.2 ? [0.3, 8] : null });
    if (sweat > 0) for (const [dx, dy] of [[-30, -50], [60, -60]]) cel(ctx, spline([[hx + dx, hy + dy - 22], [hx + dx + 10, hy + dy], [hx + dx, hy + dy + 8], [hx + dx - 10, hy + dy]], true, 4), HB.skyL, { lw: 3 });
  });
}

// ---------- the mailman (for scale: a grown-up, ~1.8 m). pose 'stand' | 'jump' ----------
export function mailman(ctx, x, y, s = 1, o = {}) {
  const { pose = 'stand', look = [0.5, 0], flip = 1, hatUp = 0 } = o, jump = pose === 'jump';
  local(ctx, x, y, s, flip, () => {
    const lift = jump ? -120 : 0;
    if (jump) { cel(ctx, ellipse(-20, -10, 40, 14, 14), HB.ink); cel(ctx, ellipse(40, -10, 40, 14, 14), HB.ink); } // shoes left behind
    cel(ctx, [[-36, -200 + lift], [36, -200 + lift], [40, -20 + lift], [6, -20 + lift], [0, -150 + lift], [-6, -20 + lift], [-40, -20 + lift]], HB.uniformD, { seed: 60 });
    cel(ctx, spline([[-55, -200 + lift], [-50, -360 + lift], [50, -360 + lift], [55, -200 + lift]], true, 4), HB.uniform, { seed: 61 });
    const arm = jump ? [[45, -350 + lift], [110, -470 + lift]] : [[45, -340], [90, -230]];
    line(ctx, arm, 26); line(ctx, arm, 26 - 2 * LINE, HB.uniform); line(ctx, [[-45, -350 + lift], [jump ? -110 : -60, jump ? -470 + lift : -220]], 26); line(ctx, [[-45, -350 + lift], [jump ? -110 : -60, jump ? -470 + lift : -220]], 26 - 2 * LINE, HB.uniform);
    const hy = -420 + lift;
    cel(ctx, spline([[-38, hy + 50], [-44, hy - 30], [0, hy - 60], [44, hy - 30], [70, hy + 6], [40, hy + 50]], true, 6), HB.skin, { seed: 62 });
    cel(ctx, ellipse(62, hy + 4, 18, 14, 12), HB.skin, { lw: 4 }); // nose
    cel(ctx, [[20, hy + 22], [70, hy + 20], [64, hy + 34], [26, hy + 34]], '#5A3A26', { lw: 3 }); // mustache
    eye(ctx, 20, hy - 14, jump ? 18 : 10, jump ? 22 : 12, { look, lidColor: HB.skin, wide: 1 });
    if (jump) { cel(ctx, ellipse(30, hy + 48, 14, 20, 12), HB.ink, { lw: 2 }); for (let i = -2; i <= 2; i++) line(ctx, [[i * 14, hy - 56], [i * 18, hy - 96]], 5); }
    const hatY = hy - 52 - hatUp * 160;
    cel(ctx, xform([[-50, 10], [50, 10], [40, -36], [-40, -36]], 0, hatY, hatUp * 0.8), HB.uniformD, { seed: 63 });
    cel(ctx, xform([[0, 4], [80, 10], [0, 16]], 30, hatY, hatUp * 0.8), HB.ink, { lw: 2 });
  });
}

// ---------- diegetic signs ----------
export function plaque(ctx, x, y, w, h, lines, o = {}) { // brass museum plaque (lines: [str, font])
  const { fill = '#C9A24A', fillD = '#8E6E26' } = o; K = 1;
  cel(ctx, rrect(x - w / 2, y - h / 2, w, h, 14), fill, { shade: { pts: rect(x - w / 2, y + h * 0.3, w, h), color: fillD, alpha: 0.5 } });
  let yy = y - h / 2; const tot = lines.reduce((a, [, f]) => a + parseInt(f.match(/(\d+)px/)[1]) * 1.15, 0); yy = y - tot / 2;
  for (const [str, font, col] of lines) { const px = parseInt(font.match(/(\d+)px/)[1]); yy += px * 1.0; text(ctx, str, x, yy, { font, align: 'center', fill: col ?? HB.ink, maxW: w - 40 }); yy += px * 0.15; }
}
export function tape(ctx, x0, x1, y, label, u = 1) { // yellow measuring tape pulled from x0 to x1
  K = 1; const x = x0 + (x1 - x0) * u;
  cel(ctx, rect(Math.min(x0, x), y - 16, Math.abs(x - x0), 32), HB.yellow, { lw: 4 });
  for (let t = Math.min(x0, x) + 30; t < Math.max(x0, x); t += 30) line(ctx, [[t, y - 16], [t, y - 4]], 3);
  cel(ctx, rrect(x0 - 40, y - 40, 80, 80, 16), HB.red, { lw: 5 });
  if (label && u > 0.95) { const mx = (x0 + x1) / 2; cel(ctx, rrect(mx - 150, y - 120, 300, 86, 18), HB.white, { lw: 5 }); text(ctx, label, mx, y - 55, { font: '64px Slab', align: 'center', fill: HB.red }); }
}
export function newspaper(ctx, x, y, s, rot) { // the spinning headline
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); K = 1;
  cel(ctx, rect(-380, -260, 760, 520), '#F1EADA');
  text(ctx, 'THE DAILY FOSSIL', 0, -190, { font: '64px Slab', align: 'center', fill: HB.ink });
  line(ctx, [[-350, -160], [350, -160]], 5);
  text(ctx, 'NEW GIANT NAMED!', 0, -70, { font: '84px Slab', align: 'center', fill: HB.red, maxW: 700 });
  text(ctx, 'Romania, 2002', 0, 0, { font: '600 46px Jost', align: 'center', fill: HB.ink });
  text(ctx, 'Buffetaut, Grigorescu & Csiki', 0, 60, { font: 'italic 500 40px Jost', align: 'center', fill: HB.ink });
  for (let i = 0; i < 5; i++) line(ctx, [[-340, 110 + i * 26], [i === 4 ? 60 : 340, 110 + i * 26]], 6, '#9C9282');
  ctx.restore();
}
export function fragment(ctx, x, y, s, rot, kind = 0) { // fossil scrap: 0..2 skull bits, 3 humerus
  const shapes = [[[-60, -30], [40, -50], [70, 0], [20, 30], [-50, 25]], [[-40, -20], [50, -30], [60, 20], [-30, 35], [-55, 5]], [[-70, -10], [-20, -40], [60, -20], [40, 25], [-40, 30]],
    spline([[-120, -16], [-90, -34], [90, -14], [120, -30], [128, 10], [90, 14], [-90, 18], [-124, 28]], true, 4)];
  local(ctx, x, y, s, 1, () => cel(ctx, shapes[kind], HB.bone, { shade: { pts: rect(-130, 8, 260, 40), color: HB.boneD, alpha: 0.7 } }), rot);
}
export function boulder(ctx, x, y, r, rot = 0) { local(ctx, x, y, 1, 1, () => cel(ctx, spline([[-r, 0], [-r * 0.7, -r * 0.8], [r * 0.2, -r], [r, -r * 0.3], [r * 0.8, r * 0.7], [-r * 0.5, r * 0.8]], true, 6), '#8C8478', { shade: { pts: rect(-r, r * 0.2, 2 * r, r), color: '#6A6358', alpha: 0.7 } }), rot); }
export function burst(ctx, x, y, r, word, color = HB.yellow) { // the comic "BONK!" star
  K = 1; cel(ctx, starPts(x, y, r, 12, 0.62, 0.2), color);
  text(ctx, word, x, y + r * 0.18, { font: `${Math.round(r * 0.5)}px Slab`, align: 'center', fill: HB.red });
}
export function caption(ctx, str, y) {
  K = 1; ctx.save(); ctx.font = '600 44px Jost';
  const w = Math.min(1000, ctx.measureText(str).width + 64);
  ctx.globalAlpha = 0.92; cel(ctx, rrect(540 - w / 2, y - 48, w, 84, 20), '#FFF8E6', { lw: 4 }); ctx.globalAlpha = 1;
  text(ctx, str, 540, y + 8, { font: '600 44px Jost', align: 'center', fill: HB.ink, maxW: 950 }); ctx.restore();
}
// groovy title lettering: thick outline + drop shadow, bouncing letters
export function title(ctx, str, x, y, px, fill, o = {}) {
  const { shadow = HB.ink, bounce = 0, t = 0, track = 2 } = o;
  ctx.save(); ctx.font = `${px}px Slab`; ctx.letterSpacing = track + 'px'; ctx.textBaseline = 'alphabetic';
  const chars = [...str], ws = chars.map(c => ctx.measureText(c).width), W = ws.reduce((a, b) => a + b, 0); let cx = x - W / 2;
  chars.forEach((c, i) => { const by = bounce * Math.sin(t * 14 + i * 0.8) * px * 0.06;
    ctx.lineJoin = 'round'; ctx.fillStyle = shadow; ctx.fillText(c, cx + px * 0.06, y + by + px * 0.08);
    ctx.lineWidth = px * 0.14; ctx.strokeStyle = HB.ink; ctx.strokeText(c, cx, y + by); ctx.fillStyle = fill; ctx.fillText(c, cx, y + by); cx += ws[i]; });
  ctx.restore();
}
