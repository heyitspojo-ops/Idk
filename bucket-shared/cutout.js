// Cutout animation for drawn art (PNG cels with transparency): load, trim, split prop sheets, and draw a cel with
// squash & stretch, flip, rotation and a filter. Classic limited TV animation = held drawings that pop, hop and swap.
// Coordinates: (x, y) is the cel's anchor, by default bottom-centre (its feet); h = height on screen in px.

const cache = new Map();
// load an image and find its opaque bounds (so anchors sit on the drawing, not the empty canvas)
export async function cels(base, names) {
  const out = {};
  await Promise.all(names.map(async n => { out[n.replace(/\.png$/, '')] = await load(base + n); }));
  return out;
}
export async function load(url) {
  if (cache.has(url)) return cache.get(url);
  const img = new Image(); img.src = url; await img.decode();
  const c = new OffscreenCanvas(img.width, img.height), g = c.getContext('2d'); g.drawImage(img, 0, 0);
  const d = g.getImageData(0, 0, img.width, img.height).data;
  let x0 = img.width, y0 = img.height, x1 = 0, y1 = 0;
  for (let y = 0; y < img.height; y += 2) for (let x = 0; x < img.width; x += 2) if (d[(y * img.width + x) * 4 + 3] > 40) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  const cel = { img, x: x0, y: y0, w: Math.max(1, x1 - x0), h: Math.max(1, y1 - y0), alpha: d, W: img.width };
  cache.set(url, cel); return cel;
}
// split a prop sheet into pieces separated by empty columns (left to right)
export function split(cel, minGap = 12) {
  const { img, alpha: d, W } = cel, cols = [];
  for (let x = 0; x < img.width; x++) { let on = false; for (let y = 0; y < img.height; y += 3) if (d[(y * W + x) * 4 + 3] > 40) { on = true; break; } cols.push(on); }
  const pieces = []; let s = -1, gap = 0;
  for (let x = 0; x <= cols.length; x++) {
    if (cols[x]) { if (s < 0) s = x; gap = 0; } else if (s >= 0 && ++gap >= minGap || (x === cols.length && s >= 0)) { pieces.push([s, x - gap]); s = -1; gap = 0; }
  }
  return pieces.map(([a, b]) => { let y0 = img.height, y1 = 0;
    for (let y = 0; y < img.height; y++) for (let x = a; x <= b; x += 2) if (d[(y * W + x) * 4 + 3] > 40) { if (y < y0) y0 = y; if (y > y1) y1 = y; break; }
    return { img, x: a, y: y0, w: b - a, h: y1 - y0 }; });
}
// draw a cel. o: { h (screen height px) | w, ax/ay anchor 0..1 (default 0.5, 1 = bottom-centre), flip, rot, sq (stretch y; x gets 1/sqrt),
//                  alpha, filter, crop:[u0,v0,u1,v1] }
export function draw(ctx, cel, x, y, o = {}) {
  if (!cel) return;
  const { ax = 0.5, ay = 1, flip = 1, rot = 0, sq = 1, alpha = 1, filter = null } = o;
  const k = o.h ? o.h / cel.h : o.w ? o.w / cel.w : 1, w = cel.w * k, h = cel.h * k;
  ctx.save(); ctx.globalAlpha *= alpha; if (filter) ctx.filter = filter;
  ctx.translate(x, y); ctx.rotate(rot); ctx.scale(flip / Math.sqrt(sq), sq);
  ctx.drawImage(cel.img, cel.x, cel.y, cel.w, cel.h, -w * ax, -h * ay, w, h);
  ctx.restore();
}
// cover-fit a painted background (any aspect) into W x H, with a pan (px offsets from centre) and zoom
export function backdrop(ctx, cel, W, H, o = {}) {
  const { px = 0, py = 0, z = 1 } = o, k = Math.max(W / cel.img.width, H / cel.img.height) * z, w = cel.img.width * k, h = cel.img.height * k;
  ctx.drawImage(cel.img, (W - w) / 2 + px, (H - h) / 2 + py, w, h);
}
