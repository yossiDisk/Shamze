/* אופנה ועוד, the clothing store: 100 real items (clothes, shoes, bags and accessories) by department — wall rails and
   double racks with clothes on hangers, a round kids' rack, folded piles on a table, shoe boxes and bags on wall shelves,
   fitting rooms, a counter, and two mannequins that can be dressed.
   One layout for every page, like toys-store.js: the clothing store page (/clothes/) builds it in full — sharp pictures,
   things you can aim at and take, colliders — and the other pages build the same thing as a light stand-in seen through
   the glass from the lobby (proxy: thumbnails, nothing aimable, no colliders).
   The shop fills x 14..30, z 18..34 (its front is on the lobby wing's z = 18 side; the room itself is built in lobby.js).
   Every item is shown by its picture on a garment-shaped card (a shirt, a dress, trousers, a bag, a hat, a shoe box front…):
   all pictures share one atlas, and all cards are one mesh, all hangers one instanced mesh, all folded layers and shoe-box
   bodies one more each. No lights are added here: a new light would recompile every material of the page. */
import * as THREE from 'three';
import { CLOTHES, DEPTS } from './clothes-data.js';

export const fmt = p => p.toFixed(2) + ' ₪';

export function buildClothesStore(scene, { base: BASE, proxy = false, colliders = null }) {
const X0 = 14, X1 = 30, Z0 = 18, Z1 = 34, XC = 22;
const FONT = 'system-ui, -apple-system, Arial, sans-serif';
const TERRA = '#a8442f', COCOA = '#3b2a24', CREAM = '#f6ece3';
const std = (color, roughness = .55, metalness = 0, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness, metalness, ...extra });
function canvas(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw && draw(c.getContext('2d'), w, h); return c; }
function canvasTex(c) { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }
function box(w, h, d, mat, x, y, z, parent) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(x, y, z); parent.add(m); return m; }
function cyl(rt, rb, h, mat, x, y, z, parent, seg = 16) { const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), mat); m.position.set(x, y, z); parent.add(m); return m; }
function group(x, z, ry = 0, parent = scene, y = 0) { const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; parent.add(g); g.updateMatrixWorld(true); return g; }
const solid = (o, pad = .03) => { if (!colliders) return; o.updateMatrixWorld(true); colliders.push(new THREE.Box3().setFromObject(o).expandByScalar(pad)); };
const fixtures = [];   // racks, shelves, tables: for aiming, a thing behind them is not seen

function signMesh(text, w, h, bg = TERRA, fg = CREAM, sub = null, glow = .25) {
  const c = canvas(1024, Math.round(1024 * h / w), (g, cw, ch) => {
    g.fillStyle = bg; g.fillRect(0, 0, cw, ch);
    g.strokeStyle = fg; g.globalAlpha = .35; g.lineWidth = Math.max(2, ch * .03); g.strokeRect(ch * .08, ch * .08, cw - ch * .16, ch - ch * .16); g.globalAlpha = 1;
    g.direction = 'rtl'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = fg;
    g.font = `700 ${Math.round(ch * (sub ? .42 : .52))}px ${FONT}`; g.fillText(text, cw / 2, sub ? ch * .4 : ch * .53, cw * .88);
    if (sub) { g.font = `500 ${Math.round(ch * .2)}px ${FONT}`; g.globalAlpha = .85; g.fillText(sub, cw / 2, ch * .76, cw * .88); }
  });
  const t = canvasTex(c);
  const face = new THREE.MeshStandardMaterial({ map: t, roughness: .6, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: glow });
  const side = std(bg, .6);
  return new THREE.Mesh(new THREE.BoxGeometry(w, h, .03), [side, side, side, side, face, face]);
}

const MAT = {
  chrome: std(0xc8ccd1, .25, .85), black: std(0x2a2523, .5, .3), oak: std(0xc9a27a, .55), white: std(0xfaf7f3, .45),
  back: std(0xeee4da, .8), body: std(0xf1ece6, .42), joint: std(0xd9d2ca, .4), curtain: std(0xb56a4e, .9), mirror: std(0xdfe8ee, .05, .95),
  terra: std(0xa8442f, .55), plinth: std(0x3b2a24, .6),
};

/* ---------- the picture atlas: every item's main image in one texture ---------- */
const N = CLOTHES.length, COLS = 10, ROWS = Math.ceil(N / COLS), CW = proxy ? 48 : 240, CH = proxy ? 64 : 320;
const atlasC = canvas(COLS * CW, ROWS * CH, (g, w, h) => { g.fillStyle = '#ece6df'; g.fillRect(0, 0, w, h); });
const atlas = canvasTex(atlasC);
const ag = atlasC.getContext('2d');
const avg = CLOTHES.map(() => new THREE.Color(0xd8cfc6));   // an item's main colour (folded layers, shoe boxes), once its picture is in
let upload = 0;
const imgLoader = new THREE.ImageLoader();
CLOTHES.forEach((t, i) => imgLoader.load(BASE + (proxy ? t.thumb : t.img), img => {
  ag.drawImage(img, (i % COLS) * CW, Math.floor(i / COLS) * CH, CW, CH);
  // the middle of the picture, where the garment is (the edges are background)
  const d = canvas(8, 8, g => g.drawImage(img, img.width * .3, img.height * .35, img.width * .4, img.height * .3, 0, 0, 8, 8)).getContext('2d').getImageData(0, 0, 8, 8).data;
  let r = 0, gg = 0, b = 0; for (let k = 0; k < d.length; k += 4) { r += d[k]; gg += d[k + 1]; b += d[k + 2]; }
  const n = d.length / 4; avg[i].setRGB(r / n / 255, gg / n / 255, b / n / 255, THREE.SRGBColorSpace);
  if (!upload) upload = setTimeout(() => { upload = 0; atlas.needsUpdate = true; recolour(); }, 200);   // one upload for a burst of loads
}));

/* ---------- garment shapes: outlines in metres; hanging ones hang from y = 0 (the hook), standing ones stand on y = 0 ---------- */
const mirrorHalf = (half, close) => { const pts = [...half]; for (let k = half.length - 1; k >= 0; k--) if (half[k][0] !== 0) pts.push([-half[k][0], half[k][1]]); return close ? close(pts) : pts; };
const OUT = {
  top: mirrorHalf([[0, -.075], [.075, -.04], [.2, -.08], [.31, -.29], [.235, -.335], [.185, -.25], [.185, -.66], [0, -.665]]),
  longtop: mirrorHalf([[0, -.08], [.075, -.04], [.205, -.08], [.25, -.21], [.285, -.6], [.218, -.612], [.192, -.29], [.178, -.31], [.178, -.69], [0, -.695]]),
  dress: mirrorHalf([[0, -.09], [.055, -.03], [.11, -.035], [.145, -.13], [.135, -.3], [.115, -.43], [.15, -.6], [.205, -.85], [.25, -1.08], [.12, -1.1], [0, -1.105]]),
  pants: [[-.17, -.03], [.17, -.03], [.18, -.2], [.2, -.95], [.055, -.95], [.02, -.33], [0, -.3], [-.02, -.33], [-.055, -.95], [-.2, -.95], [-.18, -.2]],
  skirt: mirrorHalf([[0, -.03], [.15, -.03], [.18, -.2], [.25, -.6], [.13, -.625], [0, -.63]]),
  scarf: [[-.11, -.02], [.11, -.02], [.11, -.8], [.088, -.86], [.066, -.8], [.044, -.86], [.022, -.8], [0, -.86], [-.022, -.8], [-.044, -.86], [-.066, -.8], [-.088, -.86], [-.11, -.8]],
  bag: (() => { const p = []; const W = .17, H = .28, r = .045; for (let k = 0; k <= 6; k++) { const a = k / 6 * Math.PI / 2; p.push([W - r + Math.sin(a) * r, r - Math.cos(a) * r]); }
    for (let k = 0; k <= 6; k++) { const a = k / 6 * Math.PI / 2; p.push([W - .015 - r + Math.cos(a) * r, H - r + Math.sin(a) * r]); }
    const q = p.map(([x, y]) => [-x, y]).reverse(); return [...p, ...q]; })(),
  hat: (() => { const p = [[.2, 0], [.2, .022], [.13, .03]]; for (let k = 1; k < 12; k++) { const a = k / 12 * Math.PI; p.push([Math.cos(a) * .13, .03 + Math.sin(a) * .13]); } p.push([-.13, .03], [-.13, 0]); return p; })(),
  box: [[-.18, 0], [.18, 0], [.18, .22], [-.18, .22]],
  shoe: [[-.17, 0], [.17, 0], [.17, .13], [-.17, .13]],
  fold: [[-.17, -.14], [.17, -.14], [.17, .14], [-.17, .14]],
};
// the bag's handle: an arch above the bag, as a shape with its own outline
const HANDLE = (() => { const s = new THREE.Shape(); s.absarc(0, .27, .1, 0, Math.PI, false); s.lineTo(-.078, .27); s.absarc(0, .27, .078, Math.PI, 0, true); s.lineTo(.1, .27); return s; })();
// which part of the picture each shape shows: [u0, u1, v0, v1] as fractions of the picture, v from the top
// (clothes are photographed on a model, so a shirt takes the torso and trousers the legs; shoes and bags are packshots)
const CROP = {
  top: [.06, .94, .16, .8], longtop: [.06, .94, .16, .82], dress: [.12, .88, .15, .98], pants: [.24, .76, .42, 1], skirt: [.14, .86, .36, .88],
  scarf: [.3, .7, .15, .95], bag: [.08, .92, .1, .88], hat: [.12, .88, .16, .72], box: [.02, .98, .3, .72], shoe: [.02, .98, .3, .72], fold: [.15, .85, .26, .64],
};
const TEMPLATE = {};
for (const k in OUT) {
  const shape = new THREE.Shape(OUT[k].map(([x, y]) => new THREE.Vector2(x, y)));
  const geo = new THREE.ShapeGeometry(k === 'bag' ? [shape, HANDLE] : shape, 6).toNonIndexed();
  const p = geo.attributes.position.array; geo.computeBoundingBox();
  const bb = geo.boundingBox;
  TEMPLATE[k] = { pos: Float32Array.from(p), min: bb.min.clone(), max: bb.max.clone(), n: p.length / 3 };
  geo.dispose();
}
const LONG = /מעיל|סוודר|סווטשירט|ג'קט|ג׳קט|קפוצ|סריג|פוטר|אוברשירט|ארוכ|מכופתרת|פליז/;
function shapeOf(it) {
  if (it.kind === 'top') return LONG.test(it.name) ? 'longtop' : 'top';
  if (it.kind === 'bottom') return /חצאית/.test(it.name) ? 'skirt' : 'pants';
  if (it.kind === 'dress') return /בגד גוף|אוברול/.test(it.name) ? 'longtop' : 'dress';
  return { shoes: 'box', bag: 'bag', hat: 'hat', scarf: 'scarf' }[it.kind] || 'fold';
}
// a shape's triangles scaled by sc, with uvs into item i's atlas cell (shapeKey picks the crop)
function shapeData(i, key, sc = 1, cropKey = key) {
  const T = TEMPLATE[key], [u0, u1, v0, v1] = CROP[cropKey], col = i % COLS, row = Math.floor(i / COLS);
  const pos = new Float32Array(T.n * 3), uv = new Float32Array(T.n * 2), w = T.max.x - T.min.x, h = T.max.y - T.min.y, e = .004;
  for (let k = 0; k < T.n; k++) {
    const x = T.pos[k * 3], y = T.pos[k * 3 + 1];
    pos[k * 3] = x * sc; pos[k * 3 + 1] = y * sc; pos[k * 3 + 2] = 0;
    const fu = (x - T.min.x) / w, fv = (T.max.y - y) / h;
    const u = Math.min(1 - e, Math.max(e, u0 + fu * (u1 - u0))), v = Math.min(1 - e, Math.max(e, v0 + fv * (v1 - v0)));
    uv[k * 2] = (col + u) / COLS; uv[k * 2 + 1] = 1 - (row + v) / ROWS;
  }
  return { pos, uv };
}

/* ---------- cards: collected while the fixtures are built, then made into one mesh ---------- */
const cards = [];
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _v = new THREE.Vector3(), _s = new THREE.Vector3(1, 1, 1), _e = new THREE.Euler(), _n = new THREE.Vector3();
const hangerM = [];   // [matrix, scale]
// a card for item i in group g at local (x, y, z) turned ry about y (rx about x for lying cards); hang: on a hanger at that point
function addCard(g, i, x, y, z, { ry = 0, rx = 0, sc = 1, hang = false, key = shapeOf(CLOTHES[i]), where = '' } = {}) {
  _e.set(rx, ry, 0); _q.setFromEuler(_e);
  const m = new THREE.Matrix4().compose(_v.set(x, y, z), _q, _s).premultiply(g.matrixWorld);
  const { pos, uv } = shapeData(i, key, sc);
  const c = { k: cards.length, i, item: CLOTHES[i], key, sc, hang, where, local: pos, uv, matrix: m, home: m.clone(), visible: true, box: new THREE.Box3() };
  const T = TEMPLATE[key];
  c.center = new THREE.Vector3((T.min.x + T.max.x) / 2 * sc, (T.min.y + T.max.y) / 2 * sc, 0);
  cards.push(c);
  if (hang) hangerM.push([m, sc]);
  return c;
}
const idx = f => CLOTHES.map((t, i) => i).filter(i => f(CLOTHES[i]));
const by = (dept, kinds) => idx(t => t.dept === dept && (!kinds || kinds.includes(t.kind)));

/* --- a wall rail: two tiers of clothes facing out from the wall (local +z), hung side by side --- */
function wallRails(x, z, ry, len, tiers) {
  const g = group(x, z, ry), D = .34;
  box(len + .3, 2.6, .03, MAT.back, 0, 1.3 + .05, .015, g);
  box(len + .3, .1, .06, MAT.plinth, 0, .05, .045, g);
  tiers.forEach(({ y, list, step, sc = 1, off = 0 }) => {
    const bar = cyl(.014, .014, len, MAT.chrome, 0, y, D, g, 10); bar.rotation.z = Math.PI / 2;
    [-1, 1].forEach(s => { box(.03, .03, D, MAT.chrome, s * len / 2, y, D / 2, g); });
    const n = Math.floor(len / step);
    for (let k = 0; k < n; k++) addCard(g, list[(k + off) % list.length], -len / 2 + step * (k + .5), y, D + .012 + (k % 2) * .012, { sc, hang: true, where: 'rail' });
  });
  solid(g, .02); fixtures.push(g);
  return g;
}
/* --- a double rack: a frame on feet with two rails, clothes facing out on both sides --- */
function doubleRack(x, z, ry, len, H, listA, listB, step, sc = 1) {
  const g = group(x, z, ry), W = .2;
  [-1, 1].forEach(s => {
    cyl(.016, .016, H, MAT.chrome, s * len / 2, H / 2, 0, g, 10);
    box(.05, .03, .62, MAT.chrome, s * len / 2, .02, 0, g);
    [-1, 1].forEach(t => cyl(.022, .022, .03, MAT.black, s * len / 2, .015, t * .3, g, 10));
    box(.03, .03, 2 * W, MAT.chrome, s * len / 2, H, 0, g);
  });
  [-1, 1].forEach(t => { const b = cyl(.012, .012, len, MAT.chrome, 0, H, t * W, g, 10); b.rotation.z = Math.PI / 2; });
  const n = Math.floor(len / step);
  for (let k = 0; k < n; k++) {
    addCard(g, listA[k % listA.length], -len / 2 + step * (k + .5), H, W + .012 + (k % 2) * .01, { sc, hang: true, where: 'rack' });
    addCard(g, listB[(k + 3) % listB.length], len / 2 - step * (k + .5), H, -W - .012 - (k % 2) * .01, { ry: Math.PI, sc, hang: true, where: 'rack' });
  }
  solid(g, .02); fixtures.push(g);
  return g;
}
/* --- a round rack (the kids' clothes): a ring on a pole, clothes facing outwards all round --- */
function roundRack(x, z, r, H, list, sc) {
  const g = group(x, z, 0);
  cyl(.03, .03, H, MAT.chrome, 0, H / 2, 0, g, 12); cyl(.3, .34, .04, MAT.black, 0, .02, 0, g, 24);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(r, .012, 6, 48), MAT.chrome); ring.rotation.x = Math.PI / 2; ring.position.y = H; g.add(ring);
  [0, 1, 2, 3].forEach(k => { const a = k * Math.PI / 2, b = box(r, .02, .02, MAT.chrome, Math.cos(a) * r / 2, H, -Math.sin(a) * r / 2, g); b.rotation.y = a; });
  const n = list.length;
  for (let k = 0; k < n; k++) { const a = k / n * Math.PI * 2; addCard(g, list[k], Math.sin(a) * (r + .012), H, Math.cos(a) * (r + .012), { ry: a, sc, hang: true, where: 'round' }); }
  solid(g, .02); fixtures.push(g);
  return g;
}
/* --- wall shelves: boxes or standing cards on levels, local front +z --- */
const boxBodies = [];   // [matrix, item] shoe-box bodies
function wallShelves(x, z, ry, len, levels, D = .4) {
  const g = group(x, z, ry), H = levels[levels.length - 1].y + .5;
  box(len, H, .03, MAT.back, 0, H / 2, .015, g);
  [-1, 1].forEach(s => box(.04, H, D, MAT.oak, s * (len / 2 + .02), H / 2, D / 2, g));
  box(len + .08, .04, D + .02, MAT.oak, 0, H, D / 2, g);
  levels.forEach(({ y, list, kind, step, off = 0, sc = 1 }) => {
    box(len, .03, D, MAT.oak, 0, y - .015, D / 2, g);
    const n = Math.floor((len - .1) / step);
    for (let k = 0; k < n; k++) {
      const i = list[(k + off) % list.length], cx = -len / 2 + .05 + step * (k + .5);
      if (kind === 'box') {
        const bd = .3, bm = new THREE.Matrix4().compose(_v.set(cx, y + .11, D - .03 - bd / 2), _q.identity(), new THREE.Vector3(.36, .22, bd)).premultiply(g.matrixWorld);
        boxBodies.push([bm, i]);
        addCard(g, i, cx, y, D - .03 + .002, { key: 'box', where: 'shelf' });
      } else addCard(g, i, cx, y, D * .55, { sc, where: 'shelf' });
    }
  });
  solid(g, .02); fixtures.push(g);
  return g;
}
/* --- a table with folded piles: each pile is a few folded layers, the top one showing its picture --- */
const layers = [];      // [matrix, item] per folded layer
const piles = [];
function foldTable(x, z, ry, list) {
  const g = group(x, z, ry), TOP = .78, W = 1.9, D = .95;
  box(W, .05, D, MAT.oak, 0, TOP - .025, 0, g);
  box(W - .1, TOP - .1, D - .1, MAT.white, 0, (TOP - .1) / 2 + .05, 0, g);
  box(W - .06, .05, D - .06, MAT.plinth, 0, .025, 0, g);
  solid(g, .03); fixtures.push(g);
  const spots = [[-.58, -.22], [0, -.22], [.58, -.22], [-.58, .22], [0, .22], [.58, .22]];
  spots.forEach(([px, pz], k) => {
    const i = list[k % list.length], n = 4 + (k % 3), base = new THREE.Vector3(px, TOP, pz).applyMatrix4(g.matrixWorld);
    const pile = { k, i, item: CLOTHES[i], n, base, ry, layers: [], messy: false, mess: 0, jit: [], g };
    for (let l = 0; l < n; l++) { pile.layers.push(layers.length); layers.push([new THREE.Matrix4(), i]); pile.jit.push([0, 0, 0]); }
    const c = addCard(g, i, px, TOP + n * .045 + .002, pz, { rx: -Math.PI / 2, key: 'fold', where: 'pile' });
    c.pile = pile; pile.card = c; piles.push(pile);
  });
  return g;
}
// lay a pile's layers out: neat (mess 0) or messy (mess 1: layers slid and turned)
const _pq = new THREE.Quaternion(), _pe = new THREE.Euler(), _pv = new THREE.Vector3();
function layoutPile(p) {
  const e = p.mess * p.mess * (3 - 2 * p.mess);
  p.layers.forEach((li, l) => {
    const [jx, jz, ja] = p.jit[l];
    _pe.set(0, p.ry + ja * e, 0); _pq.setFromEuler(_pe);
    layers[li][0].compose(_pv.set(p.base.x + jx * e, p.base.y + .0225 + l * .045, p.base.z + jz * e), _pq, new THREE.Vector3(.36, .043, .3));
  });
  const [jx, jz, ja] = p.jit[p.n - 1];
  _pe.set(-Math.PI / 2, 0, 0, 'YXZ'); _pe.y = p.ry + ja * e; _pq.setFromEuler(_pe);
  p.card.matrix.compose(_pv.set(p.base.x + jx * e, p.base.y + p.n * .045 + .002, p.base.z + jz * e), _pq, _s);
}

/* ================= the shop floor ================= */
const W_TOPS = by('women', ['top']), W_BOT = by('women', ['bottom']), W_DRESS = by('women', ['dress']);
const M_TOPS = by('men', ['top']), M_BOT = by('men', ['bottom']);
const K_ALL = by('kids'), SHOES = by('shoes'), BAGS = idx(t => t.kind === 'bag'), HATS = idx(t => t.kind === 'hat'), SCARVES = idx(t => t.kind === 'scarf');
const KNITS = idx(t => (t.dept === 'women' || t.dept === 'men') && t.kind === 'top' && /סוודר|סריג|סווטשירט|קפוצ|פולו/.test(t.name));

// women: the wall on the bookstore side, and a rack of dresses
wallRails(X0, 26, Math.PI / 2, 9, [{ y: 2.2, list: W_TOPS, step: .66 }, { y: 1.25, list: W_BOT, step: .5, off: 2 }]);
doubleRack(17.7, 26, Math.PI / 2, 5.4, 1.78, W_DRESS, W_DRESS.slice().reverse(), .56);
// men: the wall on the entrance side, and a rack of tops and trousers
wallRails(X1, 26, -Math.PI / 2, 9, [{ y: 2.2, list: M_TOPS, step: .66 }, { y: 1.25, list: M_BOT, step: .5, off: 1 }]);
doubleRack(26.3, 26, -Math.PI / 2, 5.4, 1.78, M_TOPS.slice(6), M_BOT, .56);
// kids: a round rack at the back
roundRack(XC, 29.4, 1.2, 1.22, K_ALL.filter(i => CLOTHES[i].kind !== 'shoes'), .72);
// shoes: boxes on the back wall; bags and hats beside them; scarves on a stand by the counter
wallShelves(22.2, Z1, Math.PI, 6.2, [
  { y: .12, list: SHOES, kind: 'box', step: .4 }, { y: .56, list: SHOES, kind: 'box', step: .4, off: 5 },
  { y: 1.0, list: SHOES, kind: 'box', step: .4, off: 10 }, { y: 1.44, list: SHOES, kind: 'box', step: .4, off: 3 },
]);
wallShelves(27.6, Z1, Math.PI, 4, [{ y: .5, list: BAGS, step: .48 }, { y: 1.08, list: BAGS, step: .48, off: 4 }, { y: 1.66, list: HATS, step: .44 }]);
// a T stand of scarves by the counter
{
  const g = group(24.9, 20.9, 0), H = 1.7;
  cyl(.02, .02, H, MAT.chrome, 0, H / 2, 0, g, 10); cyl(.22, .25, .03, MAT.black, 0, .015, 0, g, 20);
  const bar = cyl(.012, .012, .9, MAT.chrome, 0, H, 0, g, 8); bar.rotation.x = Math.PI / 2;
  SCARVES.concat(SCARVES).forEach((i, k) => addCard(g, i, (k % 2 ? 1 : -1) * .015, H, -.36 + k * .24, { ry: (k % 2 ? 1 : -1) * Math.PI / 2, hang: true, where: 'stand' }));
  solid(g, .03); fixtures.push(g);
}
// folded piles of knits and sweatshirts on a table near the door
foldTable(XC, 21.9, 0, KNITS.length ? KNITS : W_TOPS);

/* --- fitting rooms: three alcoves in the back corner, curtains, mirrors --- */
const alcoves = [];
{
  const g = group(0, 0, 0), ZF = 32.35, D = Z1 - ZF, H = 2.35, xs = [14, 15.6, 17.2, 18.8];
  xs.forEach((x, k) => { if (k > 0) box(.06, H, D, MAT.white, x, H / 2, ZF + D / 2, g); });
  box(4.86, .55, .06, MAT.terra, 16.4, H + .27, ZF, g);
  const s = signMesh('תאי מדידה', 1.8, .36, TERRA, CREAM, null, .3); s.position.set(16.4, H + .27, ZF - .04); s.rotation.y = Math.PI; g.add(s);
  const cur = canvasTex(canvas(256, 64, (c, w, h) => { const gr = c.createLinearGradient(0, 0, w, 0); for (let k = 0; k <= 8; k++) gr.addColorStop(k / 8, k % 2 ? '#c27a5c' : '#9a5238'); c.fillStyle = gr; c.fillRect(0, 0, w, h); }));
  const curM = std(0xffffff, .9, 0, { map: cur, side: THREE.DoubleSide });
  for (let k = 0; k < 3; k++) {
    const x0 = xs[k] + .03, x1 = xs[k + 1] - .03, cx = (x0 + x1) / 2, w = x1 - x0;
    const rod = cyl(.01, .01, w, MAT.chrome, cx, 2.25, ZF + .05, g, 8); rod.rotation.z = Math.PI / 2;
    const curtain = new THREE.Mesh(new THREE.PlaneGeometry(1, 2.15), curM); curtain.position.set(0, 1.15, ZF + .05); g.add(curtain);
    box(w - .3, 1.7, .02, MAT.mirror, cx, 1.15, Z1 - .02, g);
    cyl(.17, .17, .42, MAT.oak, cx + .35, .21, Z1 - .45, g, 16);
    const a = { k, x0, x1, cx, z: ZF, curtain, open: .45, goal: .45, request: null, front: new THREE.Vector3(cx, 1.2, ZF - .5) };
    const setCurtain = o => { const cw = w * (1 - o * .75); curtain.scale.x = cw; curtain.position.x = x0 + cw / 2; };
    a.setCurtain = setCurtain; setCurtain(a.open);
    curtain.userData.alcove = a; alcoves.push(a);
  }
  solid(g, .02);
}

/* --- the counter, with a till and paper bags --- */
{
  const g = group(28.2, 20.0, 0);
  box(2.6, 1.0, .7, MAT.white, 0, .5, 0, g); box(2.7, .05, .78, MAT.oak, 0, 1.025, 0, g); box(2.6, .1, .72, MAT.plinth, 0, .05, 0, g);
  box(2.62, .3, .02, MAT.terra, 0, .7, .36, g);
  box(.36, .06, .3, MAT.black, -.6, 1.08, -.05, g); const scr = box(.3, .2, .02, std(0x1f2a33, .3, .4), -.6, 1.22, -.12, g); scr.rotation.x = -.25;
  [[.5, .1, 0xb5523b], [.75, .05, 0xd9c2a5], [.95, .1, 0x8e6b52]].forEach(([x, z, c]) => { box(.22, .28, .1, std(c, .9), x, 1.19, z, g); box(.12, .06, .004, MAT.black, x, 1.36, z, g); });
  const s = signMesh('קופה', .9, .3, COCOA, CREAM, null, .3); s.position.set(0, 2.85, 0); g.add(s);
  [-.3, .3].forEach(x => cyl(.006, .006, 1.0, MAT.chrome, x, 3.5, 0, g, 6));
  solid(g, .04);
}

/* --- department signs hanging from the ceiling, and signs on the back wall --- */
function hangSign(text, x, z, y = 3.0, w = 1.6, ry = 0, sub = null) {
  const s = signMesh(text, w, .42, TERRA, CREAM, sub, .3); s.position.set(x, y, z); s.rotation.y = ry; scene.add(s);
  [-1, 1].forEach(t => { const r = new THREE.Mesh(new THREE.CylinderGeometry(.006, .006, 4 - y - .21, 6), MAT.chrome); r.position.set(x + Math.cos(ry) * t * w * .35, (4 + y + .21) / 2, z - Math.sin(ry) * t * w * .35); scene.add(r); });
}
hangSign(DEPTS.women, 16.2, 26); hangSign(DEPTS.men, 27.8, 26); hangSign(DEPTS.kids, XC, 29.4, 2.75);
{ const s = signMesh(DEPTS.shoes, 1.8, .36, COCOA, CREAM, null, .3); s.position.set(22.2, 2.45, Z1 - .04); s.rotation.y = Math.PI; scene.add(s); }
{ const s = signMesh(DEPTS.acc, 2.4, .36, COCOA, CREAM, null, .3); s.position.set(27.6, 2.45, Z1 - .04); s.rotation.y = Math.PI; scene.add(s); }
{ const s = signMesh('אופנה ועוד', 2.6, .5, TERRA, CREAM, 'תודה שביקרתם', .3); s.position.set(XC, 3.45, Z0 + .04); scene.add(s); }

/* ================= mannequins ================= */
// slots: where each kind of item goes on the body (in the mannequin's own frame, its feet at y = 0, facing +z)
const SLOT = {
  dress: { key: k => k === 'longtop' ? 'longtop' : 'dress', x: 0, y: 1.53, z: .135, sc: 1 },
  top: { key: k => k, x: 0, y: 1.53, z: .14, sc: 1 },
  bottom: { key: k => k, x: 0, y: 1.02, z: .125, sc: 1 },
  shoes: { key: () => 'shoe', x: 0, y: .005, z: .16, sc: 1 },
  hat: { key: () => 'hat', x: 0, y: 1.76, z: .02, sc: .95, rx: -.2 },
  bag: { key: () => 'bag', x: .3, y: .78, z: .08, sc: .9 },
  scarf: { key: () => 'scarf', x: 0, y: 1.5, z: .155, sc: .62 },
};
const SLOT_NAME = { top: 'חלק עליון', bottom: 'חלק תחתון', dress: 'שמלה', shoes: 'נעליים', hat: 'כובע', bag: 'תיק', scarf: 'צעיף' };
const loose = new THREE.MeshStandardMaterial({ map: atlas, roughness: .65, side: THREE.DoubleSide });
function itemMesh(i, key, sc = 1, cropKey = key) {
  const { pos, uv } = shapeData(i, key, sc, cropKey);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  geo.computeVertexNormals(); geo.computeBoundingSphere();
  return new THREE.Mesh(geo, loose);
}
const mannequins = [];
function mannequin(x, z, ry, name) {
  const g = group(x, z, ry, scene, .12), B = MAT.body;
  const cap = (r, len, px, py, pz, rz = 0, sx = 1, sz = 1) => { const m = new THREE.Mesh(new THREE.CapsuleGeometry(r, len, 4, 12), B); m.position.set(px, py, pz); m.rotation.z = rz; m.scale.set(sx, 1, sz); g.add(m); return m; };
  cyl(.24, .26, .03, MAT.black, 0, .015, 0, g, 24); cyl(.012, .012, .5, MAT.chrome, 0, .25, -.06, g, 8);
  [-1, 1].forEach(s => { cap(.058, .74, s * .085, .5, 0); const f = box(.08, .05, .2, B, s * .09, .03, .05, g); });
  cap(.13, .12, 0, 1.0, 0, 0, 1.15, .75);                     // hips
  cap(.145, .3, 0, 1.25, 0, 0, 1.1, .72);                     // torso
  const sh = cap(.07, .3, 0, 1.43, 0, Math.PI / 2, 1, .9);   // shoulders
  [-1, 1].forEach(s => { cap(.04, .5, s * .25, 1.15, 0, s * .12); });
  cap(.04, .06, 0, 1.55, 0);                                   // neck
  const head = new THREE.Mesh(new THREE.SphereGeometry(.1, 20, 14), B); head.scale.set(.85, 1.15, .95); head.position.set(0, 1.7, 0); g.add(head);
  const mq = { name, g, slots: {}, wearing: {}, aimAt: new THREE.Vector3(x, 1.2, z) };
  g.userData.mannequin = mq;
  solid(g, .05);
  mannequins.push(mq);
  return mq;
}
// put item i on mannequin mq (a dress replaces top and bottom, and the other way round); returns the slot
function wear(mq, i) {
  const it = CLOTHES[i], slot = it.kind === 'bottom' ? 'bottom' : it.kind;
  if (!SLOT[slot]) return null;
  if (slot === 'dress') { undress(mq, 'top'); undress(mq, 'bottom'); }
  if (slot === 'top' || slot === 'bottom') undress(mq, 'dress');
  undress(mq, slot);
  const S = SLOT[slot], shape = shapeOf(it), key = S.key(shape);
  const crop = slot === 'shoes' ? 'shoe' : slot === 'top' && shape === 'longtop' ? 'longtop' : key;
  const m = itemMesh(i, key, S.sc, crop);
  m.position.set(S.x, S.y, S.z); if (S.rx) m.rotation.x = S.rx;
  if (slot === 'bag') m.rotation.y = .5;
  m.userData.wear = { mq, slot, i }; mq.g.add(m);
  mq.slots[slot] = m; mq.wearing[slot] = i;
  return slot;
}
function undress(mq, slot) {
  const m = mq.slots[slot]; if (!m) return false;
  mq.g.remove(m); m.geometry.dispose(); delete mq.slots[slot]; delete mq.wearing[slot]; return true;
}
const clear = mq => Object.keys(mq.slots).forEach(s => undress(mq, s));
{
  const platform = group(XC, 25.2, 0);
  cyl(1.15, 1.18, .12, MAT.white, 0, .06, 0, platform, 40); cyl(1.19, 1.19, .02, MAT.terra, 0, .11, 0, platform, 40);
  solid(platform, .05); fixtures.push(platform);
  const a = mannequin(XC - .5, 25.2, Math.PI, 'הבובה הימנית'), b = mannequin(XC + .5, 25.2, Math.PI, 'הבובה השמאלית');
  const first = (arr, re) => arr.find(i => re.test(CLOTHES[i].name)) ?? arr[0];
  // a default look on each, so the window looks dressed
  wear(a, first(W_DRESS, /מידי|סאטן/)); wear(a, first(SHOES, /עקב/)); wear(a, first(BAGS, /כתף|יד/));
  wear(b, first(M_TOPS, /ג'קט|ג׳קט/)); wear(b, first(M_BOT, /ג'ינס|ג׳ינס/)); wear(b, first(SHOES, /סניקרס.*גברים/)); wear(b, first(HATS, /בייסבול|מצחייה/));
}

/* ---------- one mesh for every card, one instanced mesh for hangers, folded layers and shoe-box bodies ---------- */
let NV = 0; cards.forEach(c => { c.v0 = NV; NV += c.local.length / 3; });
const P = new Float32Array(NV * 3), NR = new Float32Array(NV * 3), UV = new Float32Array(NV * 2), owner = new Uint16Array(NV / 3);
cards.forEach(c => { UV.set(c.uv, c.v0 * 2); for (let t = c.v0 / 3; t < (c.v0 + c.local.length / 3) / 3; t++) owner[t] = c.k; });
const cg = new THREE.BufferGeometry();
cg.setAttribute('position', new THREE.BufferAttribute(P, 3)); cg.setAttribute('normal', new THREE.BufferAttribute(NR, 3)); cg.setAttribute('uv', new THREE.BufferAttribute(UV, 2));
// write card c's vertices where its matrix puts them (or fold them to one point, hidden)
function writeCard(c) {
  const n = c.local.length / 3;
  _n.set(0, 0, 1).transformDirection(c.matrix);
  c.box.makeEmpty();
  for (let k = 0; k < n; k++) {
    const o = (c.v0 + k) * 3;
    _v.set(c.local[k * 3], c.local[k * 3 + 1], c.local[k * 3 + 2]).applyMatrix4(c.matrix);
    if (c.visible) { P[o] = _v.x; P[o + 1] = _v.y; P[o + 2] = _v.z; } else { P[o] = P[o + 1] = P[o + 2] = 0; }
    NR[o] = _n.x; NR[o + 1] = _n.y; NR[o + 2] = _n.z;
    c.box.expandByPoint(_v);
  }
}
piles.forEach(p => { layoutPile(p); p.card.home.copy(p.card.matrix); });
cards.forEach(writeCard);
cards.forEach(c => { c.homeBox = c.box.clone(); });
cg.computeBoundingSphere(); cg.computeBoundingBox();
const garments = new THREE.Mesh(cg, new THREE.MeshStandardMaterial({ map: atlas, roughness: .7 }));
garments.name = 'clothesCards'; scene.add(garments);
let dirty = false;
const refresh = c => { writeCard(c); dirty = true; };

// hangers: a hook, a neck and a slim wooden bar
const hangerGeo = (() => {
  const parts = [];
  const hook = new THREE.TorusGeometry(.024, .0035, 5, 12, Math.PI * 1.35); hook.rotateZ(-.2); hook.translate(-.012, .06, 0); parts.push(hook);
  const stem = new THREE.CylinderGeometry(.003, .003, .04, 5); stem.translate(0, .03, 0); parts.push(stem);
  [-1, 1].forEach(s => { const a = new THREE.CylinderGeometry(.006, .006, .215, 6); a.rotateZ(s * (Math.PI / 2 - .33)); a.translate(s * .1, -.025, 0); parts.push(a); });
  const pos = [], nor = [];
  parts.forEach(p => { const q = p.toNonIndexed(); pos.push(...q.attributes.position.array); nor.push(...q.attributes.normal.array); p.dispose(); q.dispose(); });
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  return geo;
})();
const hangers = new THREE.InstancedMesh(hangerGeo, std(0x8a5a3c, .5), hangerM.length);
hangerM.forEach(([m, sc], k) => { _m.copy(m).multiply(new THREE.Matrix4().makeScale(sc, sc, sc)).multiply(new THREE.Matrix4().makeTranslation(0, -.035, -.008)); hangers.setMatrixAt(k, _m); });
hangers.instanceMatrix.needsUpdate = true; hangers.computeBoundingSphere(); scene.add(hangers);

const layerMesh = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), std(0xffffff, .85), layers.length);
const boxMesh = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), std(0xffffff, .7), boxBodies.length);
function writeLayers() { layers.forEach(([m], k) => layerMesh.setMatrixAt(k, m)); layerMesh.instanceMatrix.needsUpdate = true; }
writeLayers(); boxBodies.forEach(([m], k) => boxMesh.setMatrixAt(k, m)); boxMesh.instanceMatrix.needsUpdate = true;
const _c = new THREE.Color();
function recolour() {
  layers.forEach(([, i], k) => { _c.copy(avg[i]); layerMesh.setColorAt(k, _c.offsetHSL(0, 0, (k % 2) * .03)); });
  boxBodies.forEach(([, i], k) => { _c.copy(avg[i]).lerp(new THREE.Color(0xe8dccd), .55); boxMesh.setColorAt(k, _c); });
  layerMesh.instanceColor.needsUpdate = true; boxMesh.instanceColor.needsUpdate = true;
}
recolour();
layerMesh.computeBoundingSphere(); boxMesh.computeBoundingSphere();
scene.add(layerMesh, boxMesh);

/* ---------- for the page: cards that come off their hanger or shelf ---------- */
const cardOf = faceIndex => cards[owner[faceIndex]];
// a loose copy of card c (in a hand, on the floor), centred on its middle; pose(c) is where it sits when at home
function looseOf(c) {
  const m = new THREE.Mesh(new THREE.BufferGeometry(), loose);
  const pos = c.local.slice(); for (let k = 0; k < pos.length; k += 3) { pos[k] -= c.center.x; pos[k + 1] -= c.center.y; }
  m.geometry.setAttribute('position', new THREE.BufferAttribute(pos, 3)); m.geometry.setAttribute('uv', new THREE.BufferAttribute(c.uv, 2));
  m.geometry.computeVertexNormals(); m.geometry.computeBoundingSphere();
  m.userData.card = c; return m;
}
function pose(c, matrix = c.home) {
  const m = matrix.clone().multiply(new THREE.Matrix4().makeTranslation(c.center.x, c.center.y, 0)), p = new THREE.Vector3(), q = new THREE.Quaternion();
  m.decompose(p, q, new THREE.Vector3()); return { p, q };
}
function setVisible(c, v) { c.visible = v; refresh(c); }
function messUp(p) { p.jit = p.jit.map(() => [(Math.random() - .5) * .14, (Math.random() - .5) * .12, (Math.random() - .5) * .9]); p.messy = true; }

let clock = 0;
function update(dt) {
  clock += dt;
  for (const p of piles) {
    const goal = p.messy ? 1 : 0;
    if (p.mess !== goal) { p.mess = goal > p.mess ? Math.min(1, p.mess + dt * 3) : Math.max(0, p.mess - dt * 1.6); layoutPile(p); writeLayers(); refresh(p.card); }
  }
  for (const a of alcoves) if (a.open !== a.goal) { a.open += Math.sign(a.goal - a.open) * Math.min(Math.abs(a.goal - a.open), dt * 1.5); a.setCurtain(a.open); }
  if (dirty) { cg.attributes.position.needsUpdate = true; cg.attributes.normal.needsUpdate = true; cg.computeBoundingSphere(); dirty = false; }
}

return {
  CLOTHES, DEPTS, SLOT_NAME, cards, cardOf, garments, piles, alcoves, mannequins, occluders: fixtures,
  wear, undress, clear, looseOf, pose, setVisible, messUp, update, refresh,
};
}
