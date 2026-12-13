/* בלגן שמח, the toy shop: wall shelves and gondolas stocked with the 50 real toys (boxes with the product picture on the front),
   and five unboxed toys on stands that a long Space switches on and off: a train going round a loop of track, a spinning top,
   a remote-control car, a dancing robot and a xylophone that plays a tune.
   One layout for every page, like books-store.js: the toy shop page (/toys/) builds it in full — sharp pictures, boxes you can
   aim at, working toys with sound, colliders — and the other pages build the same thing as a light stand-in seen through the
   glass from the lobby (proxy: thumbnails, nothing aimable, toys standing still, no colliders, no sound).
   The shop fills x -30..-14, z 5..21 (its front is on the lobby's -x wall; the room itself is built in lobby.js).
   All box fronts share one picture atlas and one mesh, and all box bodies one instanced mesh, so 50 toys × many facings stay
   two draw calls. No lights are added here: a new light would recompile every material of the page. */
import * as THREE from 'three';
import { TOYS, TOY_CATEGORIES } from './toys-data.js';

export const fmt = p => p.toFixed(2) + ' ₪';

export function buildToysStore(scene, { base: BASE, proxy = false, colliders = null }) {
const X0 = -30, X1 = -14, Z0 = 5, Z1 = 21, ZC = 13;
const FONT = 'system-ui, -apple-system, Arial, sans-serif';
const CAT_COLOR = { board: '#e6194b', puzzle: '#4363d8', build: '#f58231', vehicles: '#3cb44b', edu: '#911eb4', outdoor: '#00a6c8' };
const FUN = ['#e6194b', '#f58231', '#ffd23f', '#3cb44b', '#4363d8', '#911eb4', '#ff4fa3', '#00a6c8'];
const std = (color, roughness = .55, metalness = 0, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness, metalness, ...extra });
function canvas(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw && draw(c.getContext('2d'), w, h); return c; }
function canvasTex(c) { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }
function box(w, h, d, mat, x, y, z, parent) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(x, y, z); parent.add(m); return m; }
function cyl(rt, rb, h, mat, x, y, z, parent, seg = 20) { const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), mat); m.position.set(x, y, z); parent.add(m); return m; }
function sph(r, mat, x, y, z, parent) { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 16, 12), mat); m.position.set(x, y, z); parent.add(m); return m; }
function group(x, z, ry = 0, parent = scene) { const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; parent.add(g); return g; }
const solid = (o, pad = .03) => { if (!colliders) return; o.updateMatrixWorld(true); colliders.push(new THREE.Box3().setFromObject(o).expandByScalar(pad)); };

/* ---------- signs ---------- */
function signMesh(text, w, h, bg = '#4363d8', fg = '#ffffff', sub = null, glow = .25) {
  const c = canvas(1024, Math.round(1024 * h / w), (g, cw, ch) => {
    g.fillStyle = bg; g.fillRect(0, 0, cw, ch);
    g.direction = 'rtl'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = fg;
    g.font = `800 ${Math.round(ch * (sub ? .42 : .56))}px ${FONT}`; g.fillText(text, cw / 2, sub ? ch * .38 : ch / 2, cw * .92);
    if (sub) { g.font = `600 ${Math.round(ch * .24)}px ${FONT}`; g.globalAlpha = .9; g.fillText(sub, cw / 2, ch * .78, cw * .92); }
  });
  const t = canvasTex(c);
  const face = new THREE.MeshStandardMaterial({ map: t, roughness: .6, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: glow });
  const side = std(bg, .6);
  return new THREE.Mesh(new THREE.BoxGeometry(w, h, .03), [side, side, side, side, face, face]);
}

const MAT = {
  white: std(0xfbfbf8, .4), back: std(0xf3f1ec, .8), steel: std(0x9aa0a6, .35, .7), dark: std(0x2b2e33, .6, .2),
  felt: std(0x7cc46a, .95), wood: std(0xc8975e, .6), black: std(0x1b1b1f, .5), rubber: std(0x222222, .8),
};
const catMat = {}; for (const k in CAT_COLOR) catMat[k] = std(CAT_COLOR[k], .45);

/* ---------- the picture atlas: every toy's main image in one texture ---------- */
const COLS = 8, ROWS = Math.ceil(TOYS.length / COLS), CELL = proxy ? 128 : 384;
const atlasC = canvas(COLS * CELL, ROWS * CELL, (g, w, h) => { g.fillStyle = '#f4f4f4'; g.fillRect(0, 0, w, h); });
const atlas = canvasTex(atlasC);
const ag = atlasC.getContext('2d');
const avg = TOYS.map(t => new THREE.Color(CAT_COLOR[t.group]));   // a box's body colour: its picture's average colour, once loaded
let upload = 0;
const imgLoader = new THREE.ImageLoader();
TOYS.forEach((t, i) => imgLoader.load(BASE + (proxy ? t.thumb : t.img), img => {
  ag.drawImage(img, (i % COLS) * CELL, Math.floor(i / COLS) * CELL, CELL, CELL);
  const d = canvas(6, 6, g => g.drawImage(img, 0, 0, 6, 6)).getContext('2d').getImageData(0, 0, 6, 6).data;
  let r = 0, gg = 0, b = 0; for (let k = 0; k < d.length; k += 4) { r += d[k]; gg += d[k + 1]; b += d[k + 2]; }
  const n = d.length / 4; avg[i].setRGB(r / n / 255, gg / n / 255, b / n / 255, THREE.SRGBColorSpace);
  const hsl = {}; avg[i].getHSL(hsl); avg[i].setHSL(hsl.h, Math.min(1, hsl.s * 1.25 + .1), Math.min(.62, Math.max(.32, hsl.l)));
  if (!upload) upload = setTimeout(() => { upload = 0; atlas.needsUpdate = true; recolour(); }, 200);   // one upload for a burst of loads
}));
const uvOf = i => { const c = i % COLS, r = Math.floor(i / COLS), e = 2 / (COLS * CELL); return [c / COLS + e, 1 - (r + 1) / ROWS + e, (c + 1) / COLS - e, 1 - r / ROWS - e]; };

/* ---------- boxes: collected while the fixtures are built, then made into one front mesh and one instanced body mesh ---------- */
const slots = [];                 // per box: { i: toy index, toy, box: Box3 (world) }; front quad k belongs to slots[k]
const pos = [], nrm = [], uv = [], bodyM = [];
const _m = new THREE.Matrix4(), _q0 = new THREE.Quaternion(), _s = new THREE.Vector3(), _c = new THREE.Vector3(), _n = new THREE.Vector3();
const UNIT = new THREE.Box3(new THREE.Vector3(-.5, -.5, -.5), new THREE.Vector3(.5, .5, .5));
const size = i => { const h = parseInt(TOYS[i].id.slice(-6), 10); return { s: .26 + (h % 7) * .02, d: .08 + (h % 5) * .018 }; };
// a box standing on y0, its front face at local z = zf facing local +z, centred on cx, in group g
function addBox(g, i, cx, y0, zf) {
  const { s, d } = size(i);
  _m.compose(_c.set(cx, y0 + s / 2, zf - d / 2), _q0, _s.set(s, s, d)).premultiply(g.matrixWorld);
  bodyM.push([_m.clone(), i]);
  slots.push({ i, toy: TOYS[i], box: UNIT.clone().applyMatrix4(_m) });
  const [u0, v0, u1, v1] = uvOf(i);
  [[-1, -1, u0, v0], [1, -1, u1, v0], [1, 1, u1, v1], [-1, -1, u0, v0], [1, 1, u1, v1], [-1, 1, u0, v1]].forEach(([a, b, u, v]) => {
    _c.set(cx + a * s / 2, y0 + s / 2 + b * s / 2, zf + .0025).applyMatrix4(g.matrixWorld); pos.push(_c.x, _c.y, _c.z);
    _n.set(0, 0, 1).transformDirection(g.matrixWorld); nrm.push(_n.x, _n.y, _n.z); uv.push(u, v);
  });
}
// a row of boxes from xa to xb on a shelf top y0, cycling through list from offset off
function fillRow(g, list, off, xa, xb, y0, zf, gap = .055) {
  let cur = xa, j = 0;
  for (; ;) { const i = list[(off + j) % list.length], { s } = size(i); if (cur + s > xb) break; addBox(g, i, cur + s / 2, y0, zf); cur += s + gap; j++; }
}
const idx = grp => TOYS.map((t, i) => i).filter(i => !grp || [].concat(grp).includes(TOYS[i].group));
const ALL = idx();
const fixtures = [];   // shelving, for aiming: a box behind a shelf is not seen

/* --- wall shelving: white shelves, a coloured kick and front edges, the category on a header above. Local front is +z --- */
function wallShelf(x, z, ry, len, list, title, colorKey) {
  const g = group(x, z, ry), cm = catMat[colorKey] || catMat.board;
  const D = .44, HH = 1.95, levels = [.12, .58, 1.04, 1.5];
  box(len, HH, .03, MAT.back, 0, HH / 2, .015, g);
  box(len, .12, D - .02, cm, 0, .06, D / 2, g);
  [-1, 1].forEach(s => box(.04, HH, D, cm, s * (len / 2 + .02), HH / 2, D / 2, g));
  levels.forEach(y => { box(len, .03, D, MAT.white, 0, y - .015, D / 2, g); box(len, .045, .012, cm, 0, y - .02, D + .006, g); });
  box(len + .08, .04, D + .02, MAT.white, 0, HH, D / 2, g);
  const s = signMesh(title, Math.min(4.2, len * .45), .5, CAT_COLOR[colorKey] || '#4363d8'); s.position.set(0, 2.35, .06); g.add(s);
  g.updateMatrixWorld(true);
  levels.forEach((y, r) => fillRow(g, list, r * 5, -len / 2 + .07, len / 2 - .07, y, D - .035));
  solid(g, .02); fixtures.push(g);
  return g;
}
/* --- gondola: double sided, low enough to see over; side A faces local +z, side B local -z --- */
function gondola(x, z, ry, len, listA, listB, titleA, titleB, keyA, keyB) {
  const g = group(x, z, ry), HH = 1.4, D = .44, levels = [.14, .56, .98];
  box(len, HH, .05, MAT.back, 0, HH / 2, 0, g);
  box(len, .12, 2 * D, MAT.dark, 0, .06, 0, g);
  [[1, keyA], [-1, keyB]].forEach(([s, k]) => {
    levels.forEach(y => { box(len, .03, D, MAT.white, 0, y - .015, s * (D / 2 + .025), g); box(len, .045, .012, catMat[k], 0, y - .02, s * (D + .03), g); });
  });
  [-1, 1].forEach(s => box(.05, HH + .06, 2 * D + .06, catMat[keyA], s * (len / 2 + .025), (HH + .06) / 2, 0, g));
  box(len + .1, .04, 2 * D + .06, MAT.white, 0, HH + .02, 0, g);
  // header on two posts, a sign for each side
  [-1, 1].forEach(s => cyl(.015, .015, .5, MAT.steel, s * len * .3, HH + .27, 0, g, 8));
  const sa = signMesh(titleA, 2.4, .42, CAT_COLOR[keyA]); sa.position.set(0, HH + .55, .02); g.add(sa);
  const sb = signMesh(titleB, 2.4, .42, CAT_COLOR[keyB]); sb.position.set(0, HH + .55, -.02); sb.rotation.y = Math.PI; g.add(sb);
  const gb = new THREE.Group(); gb.rotation.y = Math.PI; g.add(gb);
  g.updateMatrixWorld(true);
  levels.forEach((y, r) => {
    fillRow(g, listA, r * 4, -len / 2 + .06, len / 2 - .06, y, .025 + D - .03);
    fillRow(gb, listB, r * 4 + 2, -len / 2 + .06, len / 2 - .06, y, .025 + D - .03);
  });
  solid(g, .02); fixtures.push(g);
  return g;
}

const C = TOY_CATEGORIES;
wallShelf(X0, ZC, Math.PI / 2, 11, ALL, 'המומלצים שלנו', 'board');                                  // back wall: a bit of everything
wallShelf(-22.6, Z0, 0, 11, idx('vehicles'), C.vehicles, 'vehicles');                                   // the SHAMZE side
wallShelf(-22.6, Z1, Math.PI, 11, idx(['outdoor', 'edu']), `${C.outdoor} · ${C.edu}`, 'outdoor');     // the Steimatzky side
gondola(-23, 8.6, 0, 6, idx('board'), idx('puzzle'), C.board, C.puzzle, 'board', 'puzzle');           // A faces the middle
gondola(-23, 17.4, Math.PI, 6, idx('build'), idx('edu').concat(idx('board')), C.build, `${C.edu} · ${C.board}`, 'build', 'edu');

// big sign on the back wall, above the shelves
{ const s = signMesh('בלגן שמח', 3.4, .7, '#ffd23f', '#e6194b', 'צעצועים · משחקים · יצירה', .35); s.position.set(X0 + .05, 3.15, ZC); s.rotation.y = Math.PI / 2; scene.add(s); }

/* ---------- one mesh for every box front, one instanced mesh for every box body ---------- */
const fg = new THREE.BufferGeometry();
fg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
fg.setAttribute('normal', new THREE.Float32BufferAttribute(nrm, 3));
fg.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
fg.computeBoundingSphere(); fg.computeBoundingBox();
const fronts = new THREE.Mesh(fg, new THREE.MeshStandardMaterial({ map: atlas, roughness: .42 }));
fronts.name = 'toyFronts'; scene.add(fronts);
const bodies = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), std(0xffffff, .5), bodyM.length);
bodyM.forEach(([m], k) => bodies.setMatrixAt(k, m));
bodies.instanceMatrix.needsUpdate = true;
function recolour() { bodyM.forEach(([, i], k) => bodies.setColorAt(k, avg[i])); bodies.instanceColor.needsUpdate = true; }
recolour(); bodies.computeBoundingSphere(); scene.add(bodies);
// a face index of `fronts` (two triangles per box) → its slot
const slotOf = faceIndex => slots[faceIndex >> 1];

/* ================= the unboxed toys on their stands ================= */
// sound: Web Audio, made on the first key press (browsers only start audio after a gesture); every stand has its own
// gain, turned down with the distance from the listener, so a toy across the shop is quieter than the one in front of you
let AC = null, master = null, noiseBuf = null;
function audio() {
  if (proxy) return null;
  if (!AC) {
    try {
      AC = new (window.AudioContext || window.webkitAudioContext)();
      master = AC.createGain(); master.gain.value = .55; master.connect(AC.destination);
      noiseBuf = AC.createBuffer(1, AC.sampleRate, AC.sampleRate); const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      stands.forEach(st => { st.out = AC.createGain(); st.out.gain.value = 0; st.out.connect(master); });
    } catch (e) { AC = null; }
  }
  if (AC && AC.state === 'suspended') AC.resume();
  return AC;
}
const env = (node, t, peak, att, dec) => { node.gain.setValueAtTime(0, t); node.gain.linearRampToValueAtTime(peak, t + att); node.gain.exponentialRampToValueAtTime(.0001, t + att + dec); };
// a continuous tone (motor hum, whirr) that follows the toy's speed; returns { set(freq, level), stop() }
function drone(st, type, f, filt) {
  const o = AC.createOscillator(), g = AC.createGain(), lp = AC.createBiquadFilter();
  o.type = type; o.frequency.value = f; lp.type = 'lowpass'; lp.frequency.value = filt; g.gain.value = 0;
  o.connect(lp); lp.connect(g); g.connect(st.out); o.start();
  return { set(fr, lv) { const t = AC.currentTime; o.frequency.setTargetAtTime(fr, t, .05); g.gain.setTargetAtTime(lv, t, .08); }, stop() { const t = AC.currentTime; g.gain.setTargetAtTime(0, t, .1); o.stop(t + .6); } };
}

const stands = [];
function standSign(g, title, sub, x, z, ry = Math.PI / 2, h = .95) {
  cyl(.018, .018, h, MAT.steel, x, h / 2, z, g, 8);
  cyl(.12, .14, .03, MAT.dark, x, .015, z, g, 16);
  const s = signMesh(title, .62, .3, '#ff4fa3', '#ffffff', sub, .3); s.position.set(x, h + .1, z); s.rotation.y = ry; g.add(s);
}
function stand(name, desc, g, { toyId = null, aim = null } = {}) {
  const st = { name, desc, g, on: false, toyId, out: null, aimAt: aim || g.position.clone().setY(1), level: 0 };
  g.userData.stand = st; stands.push(st); return st;
}

/* --- 1. the train: a loop of track on a table, a steam engine and two wagons; chuff and whistle --- */
const train = (() => {
  const g = group(-23, ZC, 0), TOP = .78;
  // table: a white frame with a grass-green top
  box(2.8, .05, 2, MAT.white, 0, TOP - .045, 0, g); box(2.76, .012, 1.96, MAT.felt, 0, TOP - .014, 0, g);
  box(2.6, TOP - .12, 1.8, std(0x4363d8, .5), 0, (TOP - .12) / 2 + .05, 0, g);
  box(2.64, .05, 1.84, MAT.dark, 0, .025, 0, g);
  // the loop: two straights and two half circles
  class Stadium extends THREE.Curve {
    constructor(a, r, y) { super(); this.a = a; this.r = r; this.y = y; this.L = 4 * a + 2 * Math.PI * r; }
    getPoint(t, v = new THREE.Vector3()) {
      const { a, r, y } = this; let s = ((t % 1) + 1) % 1 * this.L;
      if (s < 2 * a) return v.set(-a + s, y, r); s -= 2 * a;
      if (s < Math.PI * r) { const th = s / r; return v.set(a + r * Math.sin(th), y, r * Math.cos(th)); } s -= Math.PI * r;
      if (s < 2 * a) return v.set(a - s, y, -r); s -= 2 * a;
      const th = s / r; return v.set(-a - r * Math.sin(th), y, -r * Math.cos(th));
    }
  }
  const A = .55, Rr = .52, path = new Stadium(A, Rr, TOP + .012);
  // ballast, sleepers, two rails
  { const ballast = new THREE.Mesh(new THREE.TubeGeometry(new Stadium(A, Rr, TOP - .002), 120, .06, 4, true), std(0x9b8f80, .95)); ballast.scale.y = .12; ballast.position.y = TOP * .88; g.add(ballast); }
  const N = 64, sl = new THREE.InstancedMesh(new THREE.BoxGeometry(.028, .012, .14), std(0x6b4a2e, .8), N), _p = new THREE.Vector3(), _t = new THREE.Vector3(), _o = new THREE.Object3D();
  for (let k = 0; k < N; k++) { path.getPoint(k / N, _p); path.getTangent(k / N, _t); _o.position.copy(_p); _o.rotation.set(0, Math.atan2(-_t.z, _t.x), 0); _o.updateMatrix(); sl.setMatrixAt(k, _o.matrix); }
  sl.instanceMatrix.needsUpdate = true; g.add(sl);
  [-1, 1].forEach(s => g.add(new THREE.Mesh(new THREE.TubeGeometry(new Stadium(A, Rr + s * .042, TOP + .022), 160, .006, 5, true), MAT.steel)));
  // scenery: trees, a little station, a tunnel mouth
  const tree = (x, z, h) => { cyl(.015, .02, h * .4, std(0x6b4a2e, .8), x, TOP + h * .2, z, g, 6); const c = new THREE.Mesh(new THREE.ConeGeometry(h * .28, h * .7, 10), std(0x2f8f3a, .8)); c.position.set(x, TOP + h * .4 + h * .35, z); g.add(c); };
  [[-1.2, .8, .32], [-1.25, -.78, .28], [1.2, -.8, .3], [.15, 0, .26], [-.25, .08, .22]].forEach(([x, z, h]) => tree(x, z, h));
  { const st = group(.2, -.8, 0, g); st.position.y = TOP; box(.4, .14, .16, std(0xfff2b8, .7), 0, .07, 0, st); const roof = box(.46, .03, .22, std(0xe6194b, .6), 0, .155, 0, st); roof.rotation.x = .08; box(.5, .02, .12, std(0xcfcfcf, .8), 0, .01, .17, st); }
  // the train: each car's local +x points forward
  const wheel = new THREE.CylinderGeometry(.024, .024, .012, 14); wheel.rotateX(Math.PI / 2);
  function car(kind) {
    const c = new THREE.Group(); g.add(c);
    const wy = .024, wz = .045;
    [-.055, .055].forEach(wx => [-1, 1].forEach(s => { const w = new THREE.Mesh(wheel, MAT.rubber); w.position.set(wx, wy, s * wz); c.add(w); }));
    if (kind === 'loco') {
      const red = std(0xd7263d, .35, .2), blk = std(0x1d1f24, .4, .3), gold = std(0xd8a93a, .3, .7);
      const boiler = cyl(.045, .045, .16, red, .03, .085, 0, c, 18); boiler.rotation.z = Math.PI / 2;
      box(.2, .02, .1, blk, 0, .044, 0, c);
      box(.075, .1, .1, red, -.065, .1, 0, c); box(.09, .015, .115, blk, -.065, .157, 0, c);
      cyl(.014, .02, .06, blk, .075, .15, 0, c, 10);
      const dome = sph(.02, gold, .02, .13, 0, c); dome.scale.y = .8;
      const front = cyl(.046, .046, .01, blk, .112, .085, 0, c, 18); front.rotation.z = Math.PI / 2;
      const lamp = sph(.011, new THREE.MeshStandardMaterial({ color: 0xfff6c0, emissive: 0xffe9a0, emissiveIntensity: 1.2 }), .118, .118, 0, c);
      c.userData.chimney = new THREE.Vector3(.075, .19, 0); c.userData.lamp = lamp;
    } else {
      const col = kind === 1 ? 0x4363d8 : 0x3cb44b;
      box(.17, .075, .095, std(col, .45), 0, .075, 0, c); box(.18, .012, .105, std(0xffd23f, .5), 0, .117, 0, c);
      box(.15, .04, .07, std(kind === 1 ? 0xf58231 : 0xff4fa3, .5), 0, .14, 0, c);   // a load of coloured blocks
    }
    return c;
  }
  const cars = [car('loco'), car(1), car(2)], GAP = .235;
  // smoke: a few puffs reused
  const puffs = proxy ? [] : Array.from({ length: 12 }, () => { const m = new THREE.Mesh(new THREE.SphereGeometry(.03, 10, 8), new THREE.MeshStandardMaterial({ color: 0xf4f4f4, roughness: 1, transparent: true, opacity: 0, depthWrite: false })); m.visible = false; g.add(m); return { m, t: 9 }; });
  standSign(g, 'רכבת חשמלית', 'רווח ארוך – הפעלה', 1.55, .75);
  const st = stand('רכבת חשמלית על מסילה', 'קטר קיטור ושני קרונות נוסעים במעגל: מתחילה בשריקה, מקטרת לאורך כל הדרך', g, { toyId: '1005012357840227', aim: new THREE.Vector3(-23, .95, ZC) });
  let s = .3, v = 0, chuffT = 0, whistleT = 0, puffT = 0, pi = 0;
  const _p2 = new THREE.Vector3(), _t2 = new THREE.Vector3();
  function place() { cars.forEach((c, k) => { const u = (s - k * GAP) / path.L; path.getPoint(u, _p2); path.getTangent(u, _t2); c.position.copy(_p2); c.rotation.y = Math.atan2(-_t2.z, _t2.x); }); }
  place();
  function whistle() {
    if (!audio()) return; const t = AC.currentTime;
    [740, 932, 1110].forEach((f, k) => { const o = AC.createOscillator(), gg = AC.createGain(), vib = AC.createOscillator(), vg = AC.createGain();
      o.type = 'triangle'; o.frequency.value = f; vib.frequency.value = 6; vg.gain.value = 6; vib.connect(vg); vg.connect(o.frequency);
      gg.gain.setValueAtTime(0, t); gg.gain.linearRampToValueAtTime(.12 - k * .03, t + .06); gg.gain.setValueAtTime(.12 - k * .03, t + .75); gg.gain.exponentialRampToValueAtTime(.0001, t + 1.2);
      o.connect(gg); gg.connect(st.out); o.start(t); vib.start(t); o.stop(t + 1.3); vib.stop(t + 1.3); });
  }
  function chuff(strength) {
    if (!AC) return; const t = AC.currentTime, n = AC.createBufferSource(), bp = AC.createBiquadFilter(), gg = AC.createGain();
    n.buffer = noiseBuf; n.playbackRate.value = .7 + Math.random() * .2; bp.type = 'bandpass'; bp.frequency.value = 700 + Math.random() * 300; bp.Q.value = .9;
    env(gg, t, .55 * strength, .008, .16); n.connect(bp); bp.connect(gg); gg.connect(st.out); n.start(t, Math.random() * .5); n.stop(t + .25);
  }
  st.toggle = () => { st.on = !st.on; if (st.on) { whistle(); whistleT = 0; } };
  st.update = (dt) => {
    const target = st.on ? .42 : 0;
    v = v < target ? Math.min(target, v + dt * .22) : Math.max(target, v - dt * .3);
    puffs.forEach(p => { if (p.t > 1.6) { p.m.visible = false; return; } p.t += dt; p.m.position.y += dt * .12; p.m.scale.setScalar(1 + p.t * 2.2); p.m.material.opacity = .55 * (1 - p.t / 1.6); });
    if (v <= 0) return;
    s += v * dt; place();
    chuffT += dt * v * 9; if (chuffT > 1) { chuffT -= 1; chuff(Math.min(1, v / .42)); }
    if (st.on && (whistleT += dt) > 11) { whistleT = 0; whistle(); }
    if ((puffT += dt) > .22 && st.on) { puffT = 0; const p = puffs[pi++ % puffs.length]; p.t = 0; p.m.visible = true; p.m.position.copy(cars[0].userData.chimney).applyMatrix4(cars[0].matrix); }
  };
  st.idle = () => v <= 0 && puffs.every(p => !p.m.visible);
  solid(g, .03);
  return st;
})();

/* --- 2. a spinning top on a round pedestal: stands up and spins, wobbles and falls over when switched off --- */
const top = (() => {
  const g = group(-18.6, 10.3, 0);
  cyl(.3, .34, .72, MAT.white, 0, .36, 0, g, 28); cyl(.305, .305, .05, catMat.edu, 0, .6, 0, g, 28);
  const dish = cyl(.27, .25, .03, std(0xe9e4ff, .2, 0, { transparent: true, opacity: .85 }), 0, .735, 0, g, 28);
  const stripes = canvasTex(canvas(256, 64, (c, w, h) => { FUN.forEach((col, k) => { c.fillStyle = col; c.fillRect(k * w / FUN.length, 0, w / FUN.length + 1, h); }); c.fillStyle = 'rgba(255,255,255,.85)'; c.fillRect(0, h * .45, w, h * .1); }));
  const prof = [[0, 0], [.008, .004], [.045, .03], [.075, .058], [.078, .068], [.06, .082], [.02, .092], [.01, .094], [.01, .14], [.016, .145], [0, .15]].map(([x, y]) => new THREE.Vector2(x, y));
  const body = new THREE.Mesh(new THREE.LatheGeometry(prof, 32), std(0xffffff, .3, .1, { map: stripes }));
  const prec = new THREE.Group(); prec.position.set(0, .75, 0); g.add(prec);
  const tilt = new THREE.Group(); prec.add(tilt); tilt.add(body);
  standSign(g, 'סביבון ענק', 'רווח ארוך – לסובב', .5, 0);
  const st = stand('סביבון צבעוני', 'סביבון מסתובב על צלחת: מזדקף, מסתחרר ומזמזם, ובסוף מתנדנד ונופל', g, { aim: new THREE.Vector3(-18.6, .85, 10.3) });
  let w = 0, phi = 0, rest = 1.12, hum = null;
  tilt.rotation.z = rest; prec.position.y = .75 + .02;
  st.toggle = () => {
    st.on = !st.on;
    if (st.on && audio() && !hum) hum = drone(st, 'triangle', 180, 900);
  };
  st.update = (dt, t) => {
    w = st.on ? Math.min(42, w + dt * 30) : Math.max(0, w - dt * 7);
    body.rotation.y += w * dt;
    const k = Math.min(1, w / 26);                       // 0 lying down … 1 spinning upright
    phi += dt * (1.5 + (1 - k) * 6) * (w > 0 ? 1 : 0);
    prec.rotation.y = phi;
    tilt.rotation.z = rest * (1 - k) + .07 * k + (w > 0 && k < 1 ? Math.sin(t * 9) * .05 * (1 - k) : 0);
    prec.position.y = .75 + .02 * (1 - k);
    if (hum) { hum.set(120 + w * 6, w > 1 ? .05 + .06 * k : 0); if (!st.on && w <= 0) { hum.stop(); hum = null; } }
  };
  st.idle = () => w <= 0;
  solid(g, .03);
  return st;
})();

/* --- 3. a remote-control car driving circles on a round platform --- */
const rc = (() => {
  const g = group(-18.6, 15.7, 0), PH = .22, RR = .62;
  cyl(1, 1.02, PH, MAT.white, 0, PH / 2, 0, g, 40); cyl(1.025, 1.025, .05, catMat.vehicles, 0, PH - .03, 0, g, 40);
  const road = canvasTex(canvas(512, 512, (c, w, h) => {
    c.fillStyle = '#9ad36a'; c.fillRect(0, 0, w, h);
    c.strokeStyle = '#3a3d44'; c.lineWidth = 86; c.beginPath(); c.arc(w / 2, h / 2, w / 2 * RR, 0, 7); c.stroke();
    c.strokeStyle = '#ffffff'; c.lineWidth = 5; c.setLineDash([22, 18]); c.beginPath(); c.arc(w / 2, h / 2, w / 2 * RR, 0, 7); c.stroke();
    c.setLineDash([]); c.fillStyle = '#ffd23f'; c.beginPath(); c.arc(w / 2, h / 2, 60, 0, 7); c.fill();
  }));
  const disc = new THREE.Mesh(new THREE.CircleGeometry(.99, 48), std(0xffffff, .8, 0, { map: road })); disc.rotation.x = -Math.PI / 2; disc.position.y = PH + .002; g.add(disc);
  const car = new THREE.Group(); g.add(car);
  const red = std(0xe6194b, .3, .3), wheelG = new THREE.CylinderGeometry(.034, .034, .03, 16); wheelG.rotateX(Math.PI / 2);
  box(.24, .05, .13, red, 0, .055, 0, car); box(.11, .045, .11, std(0x22252b, .2, .1), -.02, .1, 0, car);
  box(.04, .012, .14, std(0x111111, .5), -.12, .09, 0, car);                       // spoiler
  cyl(.002, .002, .14, MAT.black, -.07, .17, .04, car, 4);
  const wheels = [];
  [[.08, 1], [.08, -1], [-.08, 1], [-.08, -1]].forEach(([x, s]) => { const w = new THREE.Mesh(wheelG, MAT.rubber); w.position.set(x, .034, s * .075); car.add(w); wheels.push(w); });
  [-1, 1].forEach(s => sph(.012, new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfff2c0, emissiveIntensity: 1 }), .12, .06, s * .045, car));
  // the remote control, lying on the edge
  { const rcG = group(.78, -.45, -.5, g); rcG.position.y = PH; box(.12, .03, .08, std(0x2a2d32, .5), 0, .015, 0, rcG); cyl(.012, .012, .02, std(0xe6194b, .4), .03, .035, 0, rcG, 10); cyl(.002, .002, .1, MAT.black, -.05, .07, .03, rcG, 4); }
  standSign(g, 'מכונית על שלט', 'רווח ארוך – לנסוע', 1.2, 0);
  const st = stand('מכונית על שלט', 'מכונית מרוץ קטנה נוסעת במעגלים על המסלול, עם זמזום של מנוע', g, { toyId: '1005013429592503', aim: new THREE.Vector3(-18.6, .45, 15.7) });
  let a = Math.PI / 2, v = 0, motor = null;
  const placeCar = () => { car.position.set(Math.cos(a) * RR, PH, -Math.sin(a) * RR); car.rotation.y = a + Math.PI / 2; };
  placeCar();
  st.toggle = () => { st.on = !st.on; if (st.on && audio() && !motor) motor = drone(st, 'sawtooth', 70, 700); };
  st.update = (dt) => {
    v = st.on ? Math.min(1.3, v + dt * 1.4) : Math.max(0, v - dt * 1.8);
    a += v / RR * dt; placeCar();
    wheels.forEach(w => { w.rotation.z -= v / .034 * dt; });
    car.rotation.z = 0; car.rotation.x = -v * .05;      // leans into the curve a little
    if (motor) { motor.set(60 + v * 110, v > .01 ? .05 + v * .05 : 0); if (!st.on && v <= 0) { motor.stop(); motor = null; } }
  };
  st.idle = () => v <= 0;
  solid(g, .03);
  return st;
})();

/* --- 4. a dancing robot: swings its arms, bobs and turns, eyes changing colour, to a little beeping tune --- */
const robot = (() => {
  const g = group(-27.3, 10.3, Math.PI / 2), PED = .5;
  box(.66, PED, .66, catMat.edu, 0, PED / 2, 0, g); box(.7, .04, .7, MAT.white, 0, PED + .02, 0, g);
  const silver = std(0xc9ced6, .3, .75), blue = std(0x4363d8, .4, .2), orange = std(0xf58231, .4);
  const eyeM = new THREE.MeshStandardMaterial({ color: 0x062a33, emissive: 0x00e0ff, emissiveIntensity: .6 });
  const chestM = new THREE.MeshStandardMaterial({ color: 0x111111, emissive: 0xff4fa3, emissiveIntensity: .3 });
  const R = new THREE.Group(); R.position.y = PED + .04; g.add(R);
  const legs = [-1, 1].map(s => { const l = new THREE.Group(); l.position.set(s * .055, .16, 0); R.add(l); box(.06, .16, .07, silver, 0, -.08, 0, l); box(.08, .035, .11, blue, 0, -.16, .015, l); return l; });
  const torso = new THREE.Group(); torso.position.y = .17; R.add(torso);
  box(.24, .2, .15, silver, 0, .1, 0, torso); box(.13, .08, .01, chestM, 0, .11, .078, torso);
  const arms = [-1, 1].map(s => { const a = new THREE.Group(); a.position.set(s * .145, .17, 0); torso.add(a); box(.05, .14, .05, blue, 0, -.07, 0, a); sph(.035, orange, 0, -.16, 0, a); return a; });
  const head = new THREE.Group(); head.position.y = .21; torso.add(head);
  box(.17, .13, .14, silver, 0, .07, 0, head); [-1, 1].forEach(s => sph(.022, eyeM, s * .04, .08, .07, head)); box(.07, .012, .01, MAT.black, 0, .035, .071, head);
  cyl(.004, .004, .06, MAT.black, 0, .16, 0, head, 6); sph(.018, std(0xe6194b, .3), 0, .195, 0, head);
  standSign(g, 'רובוט רוקד', 'רווח ארוך – לרקוד', .5, .2, 0);
  const st = stand('רובוט רוקד', 'רובוט עם עיניים מאירות שרוקד לצלילי מנגינה של צפצופים', g, { aim: new THREE.Vector3(-27.3, .85, 10.3) });
  let k = 0, ph = 0, beatT = 0, step = 0;
  const TUNE = [0, 4, 7, 4, 9, 7, 4, 2, 0, 4, 7, 12, 9, 7, 4, -1];
  function beep(semi, len) {
    if (!AC || semi < 0) return; const t = AC.currentTime, o = AC.createOscillator(), gg = AC.createGain();
    o.type = 'square'; o.frequency.value = 523.25 * Math.pow(2, semi / 12); env(gg, t, .05, .005, len); o.connect(gg); gg.connect(st.out); o.start(t); o.stop(t + len + .05);
    if (step % 2 === 0) { const kk = AC.createOscillator(), kg = AC.createGain(); kk.frequency.setValueAtTime(140, t); kk.frequency.exponentialRampToValueAtTime(45, t + .12); env(kg, t, .35, .003, .14); kk.connect(kg); kg.connect(st.out); kk.start(t); kk.stop(t + .2); }
  }
  const eyeCols = [0x00e0ff, 0xff4fa3, 0xffd23f, 0x3cb44b];
  st.toggle = () => { st.on = !st.on; if (st.on) audio(); };
  st.update = (dt, t) => {
    k = st.on ? Math.min(1, k + dt * 2.5) : Math.max(0, k - dt * 2);
    if (k <= 0) return;
    ph += dt * 2 * Math.PI * 1.9;                       // about 114 beats a minute
    R.position.y = PED + .04 + Math.abs(Math.sin(ph)) * .03 * k;
    R.rotation.y = Math.sin(ph / 4) * .5 * k;
    torso.rotation.z = Math.sin(ph) * .12 * k;
    arms[0].rotation.x = Math.sin(ph) * 1.2 * k; arms[1].rotation.x = -Math.sin(ph) * 1.2 * k;
    arms[0].rotation.z = -(.3 + Math.sin(ph * .5) * .3) * k; arms[1].rotation.z = (.3 + Math.cos(ph * .5) * .3) * k;
    legs[0].rotation.x = Math.max(0, Math.sin(ph)) * .4 * k; legs[1].rotation.x = Math.max(0, -Math.sin(ph)) * .4 * k;
    head.rotation.z = Math.sin(ph + 1) * .18 * k; head.rotation.y = Math.sin(ph / 2) * .3 * k;
    eyeM.emissive.setHex(st.on ? eyeCols[Math.floor(ph / Math.PI) % eyeCols.length] : 0x00e0ff); eyeM.emissiveIntensity = .6 + .8 * k;
    chestM.emissiveIntensity = .3 + Math.abs(Math.sin(ph)) * 1.2 * k;
    if (st.on && (beatT += dt) > .263) { beatT -= .263; beep(TUNE[step % TUNE.length], .2); step++; }
  };
  st.idle = () => k <= 0;
  solid(g, .03);
  return st;
})();

/* --- 5. a xylophone on a little table that plays a tune by itself, a mallet hitting each bar --- */
const xylo = (() => {
  const g = group(-27.3, 15.7, Math.PI / 2), TOP = .72;
  box(.9, .04, .6, MAT.wood, 0, TOP - .02, 0, g);
  [[-.4, -.26], [.4, -.26], [-.4, .26], [.4, .26]].forEach(([x, z]) => box(.04, TOP - .04, .04, MAT.wood, x, (TOP - .04) / 2, z, g));
  [-1, 1].forEach(s => { const r = box(.74, .025, .03, std(0xd83a3a, .5), 0, TOP + .0125, s * .12, g); r.rotation.y = s * .08; });
  const NOTES = [0, 2, 4, 5, 7, 9, 11, 12], bars = [];
  NOTES.forEach((n, k) => {
    const len = .3 - k * .014, m = new THREE.MeshStandardMaterial({ color: FUN[k % FUN.length], roughness: .35, metalness: .15, emissive: new THREE.Color(FUN[k % FUN.length]), emissiveIntensity: 0 });
    const b = box(.06, .016, len, m, -.31 + k * .088, TOP + .035, 0, g); bars.push({ b, m, semi: n, y: TOP + .035, hit: 0 });
    [-1, 1].forEach(s => sph(.006, MAT.steel, b.position.x, TOP + .045, s * len * .36, g));
  });
  const mallets = [-1, 1].map(s => { const mg = new THREE.Group(); g.add(mg); const st = cyl(.006, .006, .26, MAT.wood, 0, 0, .13, mg, 6); st.rotation.x = Math.PI / 2; sph(.02, std(s < 0 ? 0xe6194b : 0x4363d8, .4), 0, 0, 0, mg); mg.position.set(s * .2, TOP + .06, .32); mg.rotation.x = -.25; return mg; });
  standSign(g, 'קסילופון', 'רווח ארוך – לנגן', .62, .15, 0);
  const st = stand('קסילופון מנגן', 'קסילופון צבעוני מעץ שמנגן מנגינה קצרה, תו אחרי תו', g, { aim: new THREE.Vector3(-27.3, .8, 15.7) });
  // an original little tune: bar index per step (-1 = rest)
  const TUNE = [0, 2, 4, 2, 4, 5, 7, -1, 7, 6, 5, 4, 2, 4, 0, -1, 4, 5, 7, 5, 4, 2, 1, -1, 0, 4, 7, 4, 2, 1, 0, -1];
  let t0 = 0, step = 0, which = 0, cur = [0, 1];
  function ding(semi) {
    if (!AC) return; const t = AC.currentTime, f = 523.25 * Math.pow(2, semi / 12);
    [[1, .22, 1.1], [3.98, .05, .25], [9.2, .015, .08]].forEach(([mul, lv, dec]) => { const o = AC.createOscillator(), gg = AC.createGain(); o.type = 'sine'; o.frequency.value = f * mul; env(gg, t, lv, .003, dec); o.connect(gg); gg.connect(st.out); o.start(t); o.stop(t + dec + .1); });
  }
  st.toggle = () => { st.on = !st.on; if (st.on) { audio(); t0 = 0; step = 0; } };
  st.update = (dt) => {
    bars.forEach(b => { b.hit = Math.max(0, b.hit - dt * 4); b.b.position.y = b.y - b.hit * .006; b.m.emissiveIntensity = b.hit * .8; });
    mallets.forEach((m, k) => { const bar = bars[cur[k]]; const tx = bar.b.position.x, tz = .32; m.position.x += (tx - m.position.x) * Math.min(1, dt * 14); m.position.z = tz; m.rotation.x = -.25 - (k === which ? Math.max(0, bars[cur[k]].hit - .5) * .9 : 0); m.position.y = TOP + .06 + (k === which ? 0 : .025); });
    if (!st.on) return;
    if ((t0 += dt) > .3) {
      t0 -= .3; const n = TUNE[step++ % TUNE.length];
      if (n >= 0) { which = bars[n].b.position.x < (bars[cur[0]].b.position.x + bars[cur[1]].b.position.x) / 2 ? 0 : 1; cur[which] = n; bars[n].hit = 1; ding(bars[n].semi); }
    }
  };
  st.idle = () => !st.on && bars.every(b => b.hit <= 0);
  solid(g, .03);
  return st;
})();

/* ---------- per frame (the toy shop page only): run the toys, turn each toy's sound by the distance to the listener ---------- */
let clock = 0;
function update(dt, listener) {
  clock += dt;
  for (const st of stands) {
    if (st.on || !st.idle()) st.update(dt, clock);
    if (AC && st.out && listener) {
      const d = Math.hypot(listener.x - st.aimAt.x, listener.z - st.aimAt.z), lv = 1 / (1 + Math.pow(d / 3, 2));
      st.out.gain.setTargetAtTime(lv, AC.currentTime, .1);
    }
  }
}

return { TOYS, slots, slotOf, fronts, bodies, stands, update, audio, occluders: fixtures };
}
