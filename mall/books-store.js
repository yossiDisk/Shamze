/* The bookstore's floor (ספרים ועוד): wall bookcases, display tables, tiered stands, the counter and the signs, with the real books.
   One layout for every page: the bookstore page (/books/) builds it in full — sharp covers, books you can pick up —
   and the other pages build the same thing as a light stand-in seen through the glass from the lobby
   (proxy: small cover thumbnails, nothing pickable, no colliders), so the shop looks the same from outside and in. */
import * as THREE from 'three';
import { BOOKS } from './books-data.js';

export const fmt = p => p.toFixed(2) + ' ₪';

export function buildBooksStore(scene, { base: BASE, proxy = false, colliders = null }) {
const Z0 = 18, Z1 = 34, BLUE = '#1f4d3a';
const tex = new THREE.TextureLoader();
const std = (color, roughness = .6, metalness = 0, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness, metalness, ...extra });
function canvas(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw && draw(c.getContext('2d'), w, h); return c; }
function canvasTex(c) { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }
const FONT = 'system-ui, -apple-system, Arial, sans-serif';
const pickables = [];

// wood: the floor's veneer, darker for the tables; light birch for the shelving
function wood(color, rx = 1, ry = 1, extra = {}) {
  const load = (s, srgb) => { const t = tex.load(`${BASE}assets/textures/okoume_veneer_${s}.jpg`); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); t.anisotropy = 8; if (srgb) t.colorSpace = THREE.SRGBColorSpace; return t; };
  return new THREE.MeshPhysicalMaterial({ color, map: load('diff', true), normalMap: load('nor'), roughnessMap: load('rough'), roughness: .8, clearcoat: .25, clearcoatRoughness: .35, ...extra });
}
const MAT = {
  walnut: wood(0x8a5c3c, 2, 1), walnutLeg: wood(0x6e4a31, .3, 1),
  birch: wood(0xf4ece0, 1.5, .25, { clearcoat: 0 }), birchSide: wood(0xf1e8db, .2, 1, { clearcoat: 0 }),
  backPanel: std(0xe9e2d6, .85), plinth: std(0x2b2e33, .6, .2), steel: std(0x2a2d32, .35, .7),
  acrylic: new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: .05, transparent: true, opacity: .25, depthWrite: false }),
  pages: std(0xf3ecdc, .92), blue: std(0x1f4d3a, .5),
};

/* ---------- one book: a box sized like the real thing; cover, spine with the title, back cover with the details ---------- */
// face groups: spine (+x: on the right of the front cover, as on a Hebrew book) · pages (-x, top, bottom) · front (+z) · back (-z)
const BOOK_GEO = (() => {
  const g = new THREE.BoxGeometry(1, 1, 1); g.clearGroups();
  g.addGroup(0, 6, 0); g.addGroup(6, 18, 1); g.addGroup(24, 6, 2); g.addGroup(30, 6, 3); return g;
})();
const LOOK = {};  // per title: materials, average cover colour, back cover (drawn the first time someone flips it)
function wrapLines(g, s, maxW) {
  const words = s.split(/\s+/), lines = []; let line = '';
  for (const w of words) { const t = line ? line + ' ' + w : w; if (g.measureText(t).width > maxW && line) { lines.push(line); line = w; } else line = t; }
  if (line) lines.push(line); return lines;
}
function lum(c) { return .299 * c.r + .587 * c.g + .114 * c.b; }
function lookOf(b) {
  if (LOOK[b.id]) return LOOK[b.id];
  const L = LOOK[b.id] = { avg: new THREE.Color(0x777777) };
  const spineC = canvas(96, 768);
  const spineT = canvasTex(spineC);
  const drawSpine = () => {
    const g = spineC.getContext('2d'), w = spineC.width, h = spineC.height;
    const bg = L.avg.clone().multiplyScalar(.85), fg = lum(bg) > .55 ? '#1a1a1a' : '#ffffff';
    g.fillStyle = '#' + bg.getHexString(); g.fillRect(0, 0, w, h);
    g.save(); g.translate(w / 2, h / 2); g.rotate(-Math.PI / 2);          // Hebrew spine: reads from the top down
    g.direction = 'rtl'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = fg;
    g.font = `800 40px ${FONT}`; g.fillText(b.title, 90, -6, h * .62);
    g.font = `500 24px ${FONT}`; g.globalAlpha = .85; g.fillText(b.author.split(',')[0], -h * .33, -4, h * .26);
    g.restore();
    g.fillStyle = fg; g.globalAlpha = .9; g.font = `700 15px ${FONT}`; g.textAlign = 'center'; g.direction = 'rtl'; g.fillText('ספרים ועוד', w / 2, h - 22);
    g.globalAlpha = 1; spineT.needsUpdate = true;
  };
  drawSpine();
  const cover = tex.load(BASE + (proxy ? b.img.replace('assets/books/', 'assets/books/thumbs/') : b.img), t => {
    const c = canvas(8, 8, g => g.drawImage(t.image, 0, 0, 8, 8)), d = c.getContext('2d').getImageData(0, 0, 8, 8).data;
    let r = 0, gg = 0, bb = 0; for (let i = 0; i < d.length; i += 4) { r += d[i]; gg += d[i + 1]; bb += d[i + 2]; }
    const n = d.length / 4; L.avg.setRGB(r / n / 255, gg / n / 255, bb / n / 255, THREE.SRGBColorSpace);
    drawSpine(); L.back.color.copy(L.avg);
  });
  cover.colorSpace = THREE.SRGBColorSpace; cover.anisotropy = 8;
  L.spine = new THREE.MeshStandardMaterial({ map: spineT, roughness: .5 });
  L.front = new THREE.MeshStandardMaterial({ map: cover, roughness: .42 });
  L.back = new THREE.MeshStandardMaterial({ color: 0x777777, roughness: .45 });
  L.mats = [L.spine, MAT.pages, L.front, L.back];
  return L;
}
// the back cover, in Hebrew: title, author, blurb in our words, publisher / category, price and a barcode
function drawBack(b) {
  const L = lookOf(b); if (L.backDrawn) return; L.backDrawn = true;
  const W = 768, H = Math.round(768 * b.size[1] / b.size[0]);
  const bg = L.avg.clone(); const hsl = {}; bg.getHSL(hsl); bg.setHSL(hsl.h, Math.min(.55, hsl.s), Math.min(.22, hsl.l * .55 + .06));
  const c = canvas(W, H, (g) => {
    g.fillStyle = '#' + bg.getHexString(); g.fillRect(0, 0, W, H);
    const grd = g.createLinearGradient(0, 0, 0, H); grd.addColorStop(0, 'rgba(255,255,255,.06)'); grd.addColorStop(1, 'rgba(0,0,0,.25)'); g.fillStyle = grd; g.fillRect(0, 0, W, H);
    g.direction = 'rtl'; g.textAlign = 'right'; g.textBaseline = 'alphabetic';
    const M = 64, R = W - M; let y = 120;
    g.fillStyle = '#ffffff'; g.font = `800 58px ${FONT}`;
    for (const ln of wrapLines(g, b.title, W - 2 * M)) { g.fillText(ln, R, y); y += 66; }
    g.font = `500 36px ${FONT}`; g.fillStyle = 'rgba(255,255,255,.8)'; g.fillText(b.author, R, y + 4); y += 44;
    g.fillStyle = '#5aa9ff'; g.fillRect(R - 120, y, 120, 6); y += 70;
    g.fillStyle = '#ffffff'; g.font = `400 40px ${FONT}`;
    for (const ln of wrapLines(g, b.summary, W - 2 * M)) { g.fillText(ln, R, y); y += 56; }
    y += 30;
    g.font = `500 32px ${FONT}`; g.fillStyle = 'rgba(255,255,255,.8)';
    g.fillText(`הוצאה לאור: ${b.publisher}`, R, y); y += 46;
    g.fillText(b.pages ? `${b.pages} עמודים · ${b.category}` : `תחום: ${b.category}`, R, y); y += 40;
    // bottom band: price on the right, barcode on the left
    const by = H - 210;
    g.fillStyle = 'rgba(0,0,0,.28)'; g.fillRect(0, by - 30, W, 240);
    g.fillStyle = '#ffffff'; g.font = `800 64px ${FONT}`; g.fillText(fmt(b.price), R, by + 70);
    g.font = `500 24px ${FONT}`; g.fillStyle = 'rgba(255,255,255,.7)'; g.fillText('מקור המחיר: steimatzky.co.il · דצמבר 2026', R, by + 112);
    g.font = `800 30px ${FONT}`; g.fillStyle = '#ffffff'; g.fillText('ספרים ועוד', R, by + 160);
    const bx = M, bw = 250, bh = 120; g.fillStyle = '#fff'; g.fillRect(bx, by, bw, bh + 40);
    g.fillStyle = '#111'; let x = bx + 14; const digits = ('729' + b.id).split('').map(Number);
    for (let i = 0; x < bx + bw - 16; i++) { const d = digits[i % digits.length], lw = 2 + (d % 3) * 2; if (i % 2 === 0) g.fillRect(x, by + 10, lw, bh - 10); x += lw + 2 + ((d * 7) % 3); }
    g.font = `500 20px ${FONT}`; g.textAlign = 'center'; g.direction = 'ltr'; g.fillText(b.id, bx + bw / 2, by + bh + 28);
  });
  L.back.map = canvasTex(c); L.back.color.set(0xffffff); L.back.needsUpdate = true;
}

// a copy of book b; pickable copies get the info box, Enter and the hand. Size in metres.
function book(b, parent, x, y, z, rx = 0, ry = 0, pick = true) {
  const L = lookOf(b), [w, h, t] = b.size.map(v => v / 100);
  const m = new THREE.Mesh(BOOK_GEO, L.mats);
  m.scale.set(w, h, t); m.position.set(x, y, z); m.rotation.set(rx, ry, 0, 'YXZ');
  parent.add(m);
  if (pick && !proxy) { m.userData.book = b; pickables.push(m); }
  return m;
}
const dims = b => b.size.map(v => v / 100);
// a cycle through a list of books, so every stand shows a mix
function cycler(list, start = 0) { let i = start; return () => list[i++ % list.length]; }

/* ---------- signs ---------- */
function signMesh(text, w, h, bg = BLUE, fg = '#ffffff', sub = null) {
  const c = canvas(1024, Math.round(1024 * h / w), (g, cw, ch) => {
    g.fillStyle = bg; g.fillRect(0, 0, cw, ch);
    g.direction = 'rtl'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = fg;
    g.font = `800 ${Math.round(ch * (sub ? .42 : .52))}px ${FONT}`; g.fillText(text, cw / 2, sub ? ch * .4 : ch / 2, cw * .9);
    if (sub) { g.font = `500 ${Math.round(ch * .2)}px ${FONT}`; g.globalAlpha = .85; g.fillText(sub, cw / 2, ch * .78, cw * .9); }
  });
  const t = canvasTex(c);
  const face = new THREE.MeshStandardMaterial({ map: t, roughness: .6, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: .25 });
  const side = std(bg, .6);
  return new THREE.Mesh(new THREE.BoxGeometry(w, h, .035), [side, side, side, side, face, face]);
}
function hangingSign(scene, text, x, y, z, ry = 0, w = 2.4, sub = null) {
  const s = signMesh(text, w, .5, BLUE, '#ffffff', sub); s.position.set(x, y, z); s.rotation.y = ry; scene.add(s);
  [-1, 1].forEach(k => { const r = new THREE.Mesh(new THREE.CylinderGeometry(.005, .005, 4 - y - .25, 6), MAT.steel);
    r.position.set(x + Math.cos(ry) * k * w * .4, (4 + y + .25) / 2, z - Math.sin(ry) * k * w * .4); scene.add(r); });
}


{
    const solid = (o, pad = .03) => { if (!colliders) return; o.updateMatrixWorld(true); colliders.push(new THREE.Box3().setFromObject(o).expandByScalar(pad)); };
    const box = (w, h, d, mat, x, y, z, parent) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(x, y, z); parent.add(m); return m; };
    const fill = [];          // filler spines on the wall shelves: one instanced mesh for all
    const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _p = new THREE.Vector3(), _s = new THREE.Vector3(), SPINE_Q = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), -Math.PI / 2);
    let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

    const all = BOOKS, cat = (...c) => all.filter(b => c.includes(b.category));
    const best = all.filter(b => b.lists.includes('bestseller')), fresh = all.filter(b => b.lists.includes('new'));
    const fiction = cat('סיפורת', 'אוטוביוגרפיה זכרונות', 'חברה ומדינה', 'פסיכולוגיה מודעות ועזרה עצמית', 'ספרי מתנה');
    const genre = cat('מתח', 'ספרות רומנטית'), kids = cat('נוער צעיר', 'ספרי מתנה');

    /* --- wall bookcase: birch carcass, 5 shelves, face-out real books among filler spines. Local front is +z --- */
    function bookcase(x, z, ry, len, pickBook) {
      const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; scene.add(g);
      const D = .38, H = 2.1, bays = Math.max(1, Math.round(len / 1.05)), bw = len / bays;
      const car = new THREE.Group(); g.add(car);
      box(len, H, .02, MAT.backPanel, 0, H / 2, .01, car);
      box(len, .1, D - .03, MAT.plinth, 0, .05, D / 2 + .005, car);
      box(len + .04, .035, D + .02, MAT.birch, 0, H, D / 2, car);
      for (let i = 0; i <= bays; i++) box(.03, H, D, MAT.birchSide, -len / 2 + i * bw, H / 2, D / 2, car);
      const shelfY = [.1, .5, .9, 1.3, 1.7];
      shelfY.forEach(y => box(len, .025, D, MAT.birch, 0, y + .0125, D / 2, car));
      g.updateMatrixWorld(true);
      shelfY.forEach((y, r) => {
        const top = y + .025;
        for (let i = 0; i < bays; i++) {
          const x0 = -len / 2 + i * bw + .03, x1 = x0 + bw - .03;
          const faceOut = r >= 1 && r <= 3 && (i + r) % 2 === 0;
          let fx0 = x1, fx1 = x1;
          if (faceOut) {       // one or two books facing out in the middle of the bay
            const n = r === 2 ? 2 : 1, picks = Array.from({ length: n }, pickBook);
            const wsum = picks.reduce((s, b) => s + dims(b)[0] + .03, 0);
            let cx = (x0 + x1) / 2 + wsum / 2;
            fx0 = (x0 + x1) / 2 - wsum / 2 - .02; fx1 = cx + .02;
            for (const b of picks) {
              const [w, h, t] = dims(b); cx -= w / 2 + .015;
              const tilt = -.1; book(b, g, cx, top + h / 2 * Math.cos(tilt) + .002, D - .16 + t / 2 + Math.sin(-tilt) * h / 2, tilt, 0);
              cx -= w / 2 + .015;
            }
          }
          // filler spines, standing upright, spines to the front, a little gap here and there
          let xx = x0;
          while (xx < x1 - .015) {
            const t = .014 + rnd() * .034, h = .18 + rnd() * .09, w = Math.min(.25, .12 + rnd() * .1);
            if (xx + t > fx0 && xx < fx1) { xx = fx1; continue; }
            if (xx + t > x1) break;
            if (rnd() < .025) { xx += .03 + rnd() * .05; continue; }
            _p.set(xx + t / 2, top + h / 2, D - .015 - w / 2); _s.set(w, h, t);
            _m.compose(_p, SPINE_Q, _s).premultiply(g.matrixWorld);
            fill.push([_m.clone(), rnd()]);
            xx += t + .001;
          }
        }
      });
      solid(car, .02);
      return g;
    }
    const cyc = (l, s) => cycler(l, s);
    bookcase(-12, 26.7, Math.PI / 2, 13.6, cyc(fiction));           // left wall: fiction, memoir, non-fiction
    bookcase(12, 26.7, -Math.PI / 2, 13.6, cyc(genre.concat(kids)));  // right wall: thrillers, romance, kids
    bookcase(-7.05, 34, Math.PI, 8.9, cyc(all, 3));                  // back wall, either side of the big sign
    bookcase(7.05, 34, Math.PI, 8.9, cyc(all, 11));

    // filler spines: one instanced mesh, muted cloth/paper colours, a light band near the top and bottom
    {
      const sc = canvas(64, 256, (g, w, h) => {
        g.fillStyle = '#d9d9d9'; g.fillRect(0, 0, w, h);
        g.fillStyle = '#ffffff'; g.fillRect(0, 18, w, 10); g.fillRect(0, h - 34, w, 8);
        g.fillStyle = 'rgba(255,255,255,.6)'; g.fillRect(w * .3, 70, w * .4, 110);
      });
      const pal = [0x7b2d26, 0x1f3a5f, 0x2f4f3a, 0xc9a227, 0xe8e0cc, 0x222222, 0x2a6f73, 0x5b2340, 0x8c8c88, 0xf2f2ee, 0xb5552b, 0x3b4a6b, 0x6b7f3a, 0xd8c3a5];
      const im = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshStandardMaterial({ map: canvasTex(sc), roughness: .72 }), fill.length);
      const col = new THREE.Color();
      fill.forEach(([m, r], i) => { im.setMatrixAt(i, m); col.setHex(pal[Math.floor(r * pal.length) % pal.length]); im.setColorAt(i, col); });
      im.instanceMatrix.needsUpdate = true; im.instanceColor.needsUpdate = true; im.computeBoundingSphere();
      scene.add(im);
    }

    /* --- display table: walnut top on a dark base, a low riser in the middle; stacks lying flat, a few standing on acrylic easels --- */
    function table(x, z, W, Dp, pickBook) {
      const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g);
      const TH = .76;
      box(W, .05, Dp, MAT.walnut, 0, TH - .025, 0, g);
      box(W - .2, TH - .05 - .06, Dp - .2, MAT.walnutLeg, 0, (TH - .05) / 2 + .03, 0, g);
      box(W - .16, .06, Dp - .16, MAT.plinth, 0, .03, 0, g);
      const rw = W * .45, rh = .16, rd = .3;
      box(rw, rh, rd, MAT.walnut, 0, TH + rh / 2, 0, g);
      // flat stacks: front row faces the entrance (-z), back row faces the far side
      const cols = Math.max(2, Math.floor(W / .42)), span = W - .3;
      [-1, 1].forEach(side => {
        for (let i = 0; i < cols; i++) {
          const b = pickBook(), [w, h, t] = dims(b);
          const cx = -span / 2 + (i + .5) * span / cols, cz = side * (Dp / 2 - .08 - h / 2) * .95;
          if (Math.abs(cx) < rw / 2 + w / 2 && Math.abs(cz) < rd / 2 + h / 2) continue;
          const yaw = (side < 0 ? Math.PI : 0) + (rnd() - .5) * .12, n = 1 + Math.floor(rnd() * 3);
          for (let k = 0; k < n; k++) book(b, g, cx + (rnd() - .5) * .01, TH + t / 2 + k * t, cz, -Math.PI / 2, yaw + (rnd() - .5) * .04, k === n - 1);
        }
      });
      // on the riser: books standing on clear easels, back to back
      const n = Math.max(2, Math.floor(rw / .2));
      [-1, 1].forEach(side => {
        for (let i = 0; i < n; i++) {
          const b = pickBook(), [w, h, t] = dims(b), tilt = -.22;
          const cx = -rw / 2 + (i + .5) * rw / n, yaw = side < 0 ? Math.PI : 0;
          book(b, g, cx, TH + rh + h / 2 * Math.cos(tilt) + .01, side * (.05 + Math.sin(-tilt) * h / 2 - .03), tilt, yaw);
          box(w * .5, .012, .05, MAT.acrylic, cx, TH + rh + .006, side * .07, g);
        }
      });
      solid(g, .02);
      return g;
    }
    table(0, 24.6, 2.5, 1.25, cyc(best));
    table(-6.2, 24.6, 2.1, 1.15, cyc(fresh, 2));
    table(6.2, 24.6, 2.1, 1.15, cyc(genre));
    table(0, 29.8, 1.7, 1.0, cyc(kids));

    /* --- tiered display stand: double sided, three ledges each side, books face-out leaning back --- */
    function stand(x, z, W, pickBook) {
      const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g);
      const H = 1.55, ang = .2;
      box(W, .08, .9, MAT.plinth, 0, .04, 0, g);
      box(W, H, .06, MAT.birch, 0, H / 2 + .08, 0, g);
      [-W / 2, W / 2].forEach(sx => box(.04, H + .02, .92, MAT.birchSide, sx, (H + .1) / 2 + .02, 0, g));
      [-1, 1].forEach(side => {
        [.32, .78, 1.24].forEach((ly, r) => {
          const lz = side * (.36 - r * .09);
          box(W - .06, .025, .2, MAT.walnut, 0, ly, lz, g);
          box(W - .06, .05, .012, MAT.walnut, 0, ly + .03, lz + side * .095, g);
          const cnt = Math.floor((W - .1) / .2);
          for (let i = 0; i < cnt; i++) {
            const b = pickBook(), [w, h, t] = dims(b), cx = -W / 2 + .05 + (i + .5) * (W - .1) / cnt;
            book(b, g, cx, ly + .0125 + h / 2 * Math.cos(ang) + .003, lz + side * (.06 - Math.sin(ang) * h / 2 + .03), -ang, side < 0 ? Math.PI : 0);
          }
        });
      });
      solid(g, .02);
      return g;
    }
    stand(-6.2, 30, 1.7, cyc(fiction, 1));
    stand(6.2, 30, 1.7, cyc(all, 5));

    // low counter under the big sign on the back wall, with a few books on top
    {
      const g = new THREE.Group(); g.position.set(0, 0, 33.55); scene.add(g);
      box(3.6, .95, .7, MAT.walnut, 0, .475, 0, g); box(3.64, .04, .74, MAT.birch, 0, .97, 0, g);
      box(3.4, .06, .02, MAT.blue, 0, .7, -.355, g);
      const next = cyc(best, 7);
      for (let i = 0; i < 5; i++) { const b = next(), [w, h, t] = dims(b), tilt = -.18; book(b, g, -1.3 + i * .65, .99 + h / 2 * Math.cos(tilt), -.12, tilt, Math.PI); }
      solid(g, .02);
    }

    /* --- signs --- */
    hangingSign(scene, 'רבי מכר', 0, 2.75, 24.6, 0, 2.2);
    hangingSign(scene, 'חדש על המדף', -6.2, 2.75, 24.6, 0, 2.2);
    hangingSign(scene, 'מתח ורומנטיקה', 6.2, 2.75, 24.6, 0, 2.2);
    hangingSign(scene, 'ילדים ונוער', 0, 2.75, 29.8, 0, 1.8);
    { const s = signMesh('סיפורת · ביוגרפיה · עיון', 4.2, .45); s.position.set(-11.97, 2.5, 26.7); s.rotation.y = Math.PI / 2; scene.add(s); }
    { const s = signMesh('מתח · רומנטיקה · ילדים ונוער', 4.2, .45); s.position.set(11.97, 2.5, 26.7); s.rotation.y = -Math.PI / 2; scene.add(s); }
    { const s = signMesh('המומלצים שלנו', 1.6, .34, '#ffffff', BLUE); s.position.set(-6.2, 1.85, 30); scene.add(s);
      const s2 = s.clone(); s2.position.x = 6.2; s2.material = signMesh('המומלצים שלנו', 1.6, .34, '#ffffff', BLUE).material; scene.add(s2); }
    { const s = signMesh('קופות', 1.6, .3, '#ffffff', BLUE); s.position.set(0, 1.35, 33.2); s.rotation.y = Math.PI; scene.add(s); }
    // a warmer pool of light over the middle of the shop
    if (!proxy) { const l = new THREE.PointLight(0xffe6c4, 4, 10, 1.6); l.position.set(0, 3.4, 29); scene.add(l); } // (an extra light would recompile every material of the page showing the stand-in)

}
return { pickables, drawBack, BOOKS };
}
