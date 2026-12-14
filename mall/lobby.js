/* SHAMZE MALL: the lobby and shop fronts shared by every page — /lobby/ (where every visit starts),
   /electronics/ (SHAMZE STORE), /books/ (ספרים ועוד, the bookstore), /toys/ (בלגן שמח) and /clothes/ (אופנה ועוד). New shops get a page of their own plus a front here.
   All pages use one world frame: SHAMZE fills z -8..8 with its glass front at z = 8, the lobby runs z 8..18
   (mall entrance at its +x end), and the bookstore's front is at z = 18 with the shop behind it (z 18..34).
   The toy shop, בלגן שמח (/toys/), closes the -x end: its front is on the x = -14 wall and the shop fills x -30..-14, z 5..21.
   East of x = 14 the lobby goes on as a wing to x = 30 (M.EX), where the mall entrance is; the clothing store, אופנה ועוד
   (/clothes/), has its front on the wing's z = 18 side (x 14..30) with the shop behind it (x 14..30, z 18..34).
   A front is placed by position and rotation ({ x, z, ry }); its local +z always points into the lobby, and the door
   tests work in those local coordinates, so a front can stand on a z wall or an x wall.
   Each page owns one side of a door: the lobby page the lobby, a shop page its own floor. When a door starts
   opening for you on your page's side, the page hands over to the page beyond it: it saves where you stand and a
   still of the last frame; the next page shows that still at once, builds the same lobby, puts you in the same spot
   with the doors as open as they were and fades the still out. Turning back from the doorway hands back the same way. */
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

export const M = { LX: 14, EX: 30, Z0: 8, Z1: 18, T: .25, LH: 4.6, MID: 13, DW: 1.25, OH: 2.85, BD: 16 };
const KEY = 'shamze.mall.walk';

// count pending loads from the start, so an arriving page knows when its textures and models are in
const LM = THREE.DefaultLoadingManager;
let loadsPending = 0;
{
  const s = LM.onStart, p = LM.onProgress, l = LM.onLoad;
  LM.onStart = (u, a, b) => { loadsPending = b - a; s && s(u, a, b); };
  LM.onProgress = (u, a, b) => { loadsPending = b - a; p && p(u, a, b); };
  LM.onLoad = () => { loadsPending = 0; l && l(); };
  LM.onError = () => { loadsPending = Math.max(0, loadsPending - 1); };
}

export function createMall({ scene, renderer, here, base = '' }) {
  const colliders = [];
  const texLoader = new THREE.TextureLoader();
  const std = (color, roughness = .5, metalness = 0, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness, metalness, ...extra });
  function canvasTex(w, h, draw) {
    const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  }
  function pbr(name, rx, ry, extra = {}) {
    const load = (suffix, srgb) => {
      const t = texLoader.load(`${base}assets/textures/${name}_${suffix}.jpg`);
      t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); t.anisotropy = 8;
      if (srgb) t.colorSpace = THREE.SRGBColorSpace; return t;
    };
    return new THREE.MeshPhysicalMaterial({ map: load('diff', true), normalMap: load('nor'), roughnessMap: load('rough'), ...extra });
  }
  function mesh(geo, mat, x = 0, y = 0, z = 0, parent = scene) {
    const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.receiveShadow = true; parent.add(m); return m;
  }
  const box = (w, h, d, mat, x, y, z, parent) => mesh(new THREE.BoxGeometry(w, h, d), mat, x, y, z, parent);
  function plane(w, h, mat, x, y, z, ry = 0, rx = 0, parent = scene) { const m = mesh(new THREE.PlaneGeometry(w, h), mat, x, y, z, parent); m.rotation.set(rx, ry, 0); return m; }
  function solid(o, pad = .02) { o.updateMatrixWorld(true); colliders.push(new THREE.Box3().setFromObject(o).expandByScalar(pad)); }
  function text(g, s, x, y, size, color, weight = 800, maxW = 1e9) {
    g.font = `${weight} ${size}px system-ui, -apple-system, Arial, sans-serif`; g.fillStyle = color;
    g.textAlign = 'center'; g.textBaseline = 'middle'; g.direction = 'rtl'; g.fillText(s, x, y, maxW);
  }
  function sign(s, w, h, bg, fg, sub, glow = .35) {
    const tex = canvasTex(1024, Math.round(1024 * h / w), (g, cw, ch) => {
      g.fillStyle = bg; g.fillRect(0, 0, cw, ch);
      text(g, s, cw / 2, sub ? ch * .42 : ch / 2, ch * (sub ? .48 : .56), fg, 800, cw * .9);
      if (sub) text(g, sub, cw / 2, ch * .82, ch * .2, fg, 500, cw * .9);
    });
    const face = new THREE.MeshStandardMaterial({ map: tex, roughness: .6, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: glow });
    const side = std(bg, .6);
    return new THREE.Mesh(new THREE.BoxGeometry(w, h, .04), [side, side, side, side, face, face]);
  }

  const alu = std(0x2a2d32, .35, .7);
  const glass = new THREE.MeshPhysicalMaterial({ color: 0xaaccdd, roughness: .03, transparent: true, opacity: .18, envMapIntensity: 1.5, side: THREE.DoubleSide, depthWrite: false });
  const leafGlass = glass.clone(); leafGlass.opacity = .22; leafGlass.color.set(0xb5d6dc);

  /* ---------- lobby: floor, ceiling with a skylight, end walls, benches ---------- */
  const LZ = (M.Z0 + M.Z1) / 2, LD = M.Z1 - M.Z0, LW = M.LX + M.EX, LXC = (M.EX - M.LX) / 2;   // lobby + east wing: x -14..30
  const floorMat = pbr('marble_01', LW / 3, LD / 3, { roughness: 1, clearcoat: .9, clearcoatRoughness: .06, color: 0xf6f3ee });
  floorMat.normalScale.set(.5, .5);
  plane(LW, LD, floorMat, LXC, 0, LZ, 0, -Math.PI / 2);
  const ceilMat = std(0xe9ebee, .9);
  plane(LW, LD, ceilMat, LXC, M.LH, LZ, 0, Math.PI / 2);
  // skylight: a long glowing well along the lobby and the wing
  const SK0 = -11, SK1 = M.EX - 3, SKC = (SK0 + SK1) / 2, SKW = SK1 - SK0;
  plane(SKW, 2.4, new THREE.MeshBasicMaterial({ color: 0xf4f8ff }), SKC, M.LH - .02, LZ, 0, Math.PI / 2);
  [[-1.25, 0], [1.25, 0]].forEach(([dz]) => box(SKW + .2, .1, .08, std(0xcfd3d8, .5, .3), SKC, M.LH - .06, LZ + dz));
  [SK0 - .05, SK1 + .05].forEach(x => box(.08, .1, 2.58, std(0xcfd3d8, .5, .3), x, M.LH - .06, LZ));
  // downlights near the shop fronts
  const dl = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfff3dc, emissiveIntensity: 2 });
  for (let x = -12; x <= M.EX - 2; x += 3) [M.Z0 + 1.1, M.Z1 - 1.1].forEach(z => {
    const c = mesh(new THREE.CircleGeometry(.11, 20), dl, x, M.LH - .01, z); c.rotation.x = Math.PI / 2;
  });
  [-8.5, 1.5, 11.5, 22.5].forEach(x => { const l = new THREE.PointLight(0xfff4e6, 7, 13, 1.6); l.position.set(x, M.LH - .5, LZ); scene.add(l); });
  // the wing's wall on the SHAMZE side (x 14..30, z = 8): plain wall, skirting and a poster for the clothing store
  {
    const ww = std(0xe4e0da, .9), WL = M.EX - M.LX;
    plane(WL, M.LH, ww, (M.LX + M.EX) / 2, M.LH / 2, M.Z0 + M.T / 2);
    box(WL, .12, .04, std(0x2b2e33, .6, .3), (M.LX + M.EX) / 2, .06, M.Z0 + M.T / 2 + .02);
    const poster = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 1.5), new THREE.MeshBasicMaterial({ toneMapped: false, map: canvasTex(780, 450, (g, w, h) => {
      g.fillStyle = '#f3e6dc'; g.fillRect(0, 0, w, h); g.fillStyle = '#a8442f'; g.fillRect(0, 0, w, 16); g.fillRect(0, h - 16, w, 16);
      text(g, 'אופנה ועוד', w / 2, h * .36, 118, '#a8442f', 900);
      text(g, 'נשים · גברים · ילדים · נעליים · תיקים', w / 2, h * .62, 36, '#3b2a24', 600);
      text(g, 'החנות ממול, מיד ליד הכניסה', w / 2, h * .8, 30, '#3b2a24', 500);
    }) }));
    poster.position.set(22, 2, M.Z0 + M.T / 2 + .02); scene.add(poster);
    box(2.7, 1.6, .03, std(0x3b2a24, .5, .2), 22, 2, M.Z0 + M.T / 2 + .004);
  }

  // -x end: the toy shop's front (built with the other fronts below)
  let entrance = null;
  // +x end of the wing: the mall entrance (glass doors, daylight outside) — where every visit starts
  {
    const ew = std(0xdedbd5, .9), EW = 6, ez0 = LZ - EW / 2, ez1 = LZ + EW / 2, EH = 3.1;
    plane(ez0 - M.Z0, M.LH, ew, M.EX, M.LH / 2, (M.Z0 + ez0) / 2, -Math.PI / 2);
    plane(M.Z1 - ez1, M.LH, ew, M.EX, M.LH / 2, (ez1 + M.Z1) / 2, -Math.PI / 2);
    plane(EW, M.LH - EH, ew, M.EX, (M.LH + EH) / 2, LZ, -Math.PI / 2);
    [-1, 1].forEach(s => box(.04, .12, ez0 - M.Z0, std(0x2b2e33, .6, .3), M.EX - .02, .06, s < 0 ? (M.Z0 + ez0) / 2 : (ez1 + M.Z1) / 2));
    // on the lobby page the middle two panes are automatic sliding doors out to the courtyard (mall/courtyard.js);
    // the other pages never see the entrance up close, so there it stays fixed glass in front of a plain daylight backdrop
    const yard = here === 'lobby';
    for (let i = 0; i <= 4; i++) if (!(yard && i === 2)) box(.12, EH, .08, alu, M.EX, EH / 2, ez0 + i * EW / 4);
    box(.12, .1, EW, alu, M.EX, EH, LZ); box(.12, .06, EW, alu, M.EX, .03, LZ);
    [0, 1, 2, 3].forEach(i => { if (!(yard && (i === 1 || i === 2))) plane(EW / 4 - .08, EH - .1, glass, M.EX, EH / 2, ez0 + (i + .5) * EW / 4, Math.PI / 2); });
    if (!yard) {
      plane(40, 20, new THREE.MeshBasicMaterial({ color: 0xf3f7fb }), M.EX + 4, 4, LZ, -Math.PI / 2);
      plane(8, 30, new THREE.MeshBasicMaterial({ color: 0xc9ced3 }), M.EX + 4, .002, LZ, 0, -Math.PI / 2);
    }
    entrance = { x: M.EX, z: LZ, w: EW, h: EH, leafW: EW / 4, glass: leafGlass, alu };
    const top = sign('SHAMZE MALL', 3.6, .6, '#111111', '#ffc400', null, .4); top.position.set(M.EX - .05, 3.75, LZ); top.rotation.y = -Math.PI / 2; scene.add(top);
    plane(2.6, 1.6, std(0x2d3036, .95), M.EX - 1, .005, LZ, 0, -Math.PI / 2); // door mat
    // directory by the entrance
    const tot = new THREE.Group(); tot.position.set(M.EX - 2.2, 0, M.Z0 + 1.2); tot.rotation.y = Math.PI / 2; scene.add(tot);
    box(.9, 2, .14, std(0x1b1d21, .5, .2), 0, 1, 0, tot);
    const dir = new THREE.Mesh(new THREE.PlaneGeometry(.8, 1.5), new THREE.MeshBasicMaterial({ map: canvasTex(400, 750, (g, w, h) => {
      g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); g.fillStyle = '#111'; g.fillRect(0, 0, w, 120);
      text(g, 'SHAMZE MALL', w / 2, 60, 44, '#ffc400');
      text(g, 'מדריך החנויות', w / 2, 175, 36, '#111');
      g.fillStyle = '#a8442f'; g.fillRect(30, 215, w - 60, 112); text(g, 'אופנה ועוד', w / 2, 252, 40, '#fff'); text(g, 'בגדים ונעליים · משמאל, ראשונה', w / 2, 300, 24, '#fff', 600);
      g.fillStyle = '#ffc400'; g.fillRect(30, 342, w - 60, 112); text(g, 'SHAMZE STORE', w / 2, 379, 36, '#111'); text(g, 'מוצרי חשמל · מימין', w / 2, 427, 24, '#111', 600);
      g.fillStyle = '#1f4d3a'; g.fillRect(30, 469, w - 60, 112); text(g, 'ספרים ועוד', w / 2, 506, 40, '#fff'); text(g, 'ספרים · משמאל', w / 2, 554, 24, '#fff', 600);
      g.fillStyle = '#ffd23f'; g.fillRect(30, 596, w - 60, 112);
      { const s = 'בלגן שמח', cols = ['#e6194b', '#3cb44b', '#4363d8', '#f58231', '#911eb4', '#e6194b', '#4363d8', '#3cb44b'];
        g.font = `900 40px system-ui, -apple-system, Arial, sans-serif`; g.textBaseline = 'middle'; g.textAlign = 'left'; g.direction = 'ltr';
        const ws = [...s].map(c => g.measureText(c).width), tot = ws.reduce((a, b) => a + b, 0); let x = w / 2 + tot / 2;
        [...s].forEach((c, i) => { x -= ws[i]; g.fillStyle = cols[i % cols.length]; g.fillText(c, x, 633); }); }
      text(g, 'צעצועים ומשחקים · בקצה, ממול', w / 2, 681, 24, '#111', 600);
    }), toneMapped: false }));
    dir.position.set(0, 1.15, .071); tot.add(dir); solid(tot);
  }
  // benches + planters near the fronts, clear of the walk between the doors and from the entrance
  // benches: hardwood slats on brushed-steel frames; planters: a real potted plant (Poly Haven, CC0) in a terracotta pot
  const slat = pbr('okoume_veneer', 1.2, .08, { color: 0xc39268, roughness: .75, clearcoat: .25, clearcoatRoughness: .4 });
  const steel = std(0xa3a8ae, .32, .9);
  function bench(x, z, ry) {
    const b = new THREE.Group(); b.position.set(x, 0, z); b.rotation.y = ry; scene.add(b);
    for (let i = 0; i < 6; i++) box(2.1, .035, .07, slat, 0, .45, -.2 + i * .082, b);                 // seat
    const back = new THREE.Group(); back.position.set(0, .5, -.25); back.rotation.x = -.16; b.add(back);
    for (let i = 0; i < 4; i++) box(2.1, .075, .03, slat, 0, .1 + i * .095, 0, back);                 // backrest
    [-.85, .85].forEach(bx => {                                                                         // steel ends
      box(.05, .43, .05, steel, bx, .215, .2, b); box(.05, .85, .05, steel, bx, .425, -.24, b);
      box(.05, .04, .5, steel, bx, .425, -.02, b); box(.05, .03, .5, steel, bx, .015, -.02, b);
    });
    box(1.75, .04, .04, steel, 0, .42, -.02, b);
    solid(b);
  }
  [[-6.2, M.Z0 + 1.6, 0], [6.2, M.Z0 + 1.6, 0], [-6.2, M.Z1 - 1.6, Math.PI], [6.2, M.Z1 - 1.6, Math.PI], [22, M.Z0 + 1.6, 0]].forEach(([x, z, ry]) => bench(x, z, ry));
  const plantSpots = [[-9.2, M.Z0 + 1.6], [9.2, M.Z0 + 1.6], [-9.2, M.Z1 - 1.6], [9.2, M.Z1 - 1.6], [18.6, M.Z0 + 1.6], [25.2, M.Z0 + 1.6]];
  plantSpots.forEach(([x, z]) => colliders.push(new THREE.Box3(new THREE.Vector3(x - .5, 0, z - .5), new THREE.Vector3(x + .5, 1.4, z + .5))));
  new GLTFLoader().load(`${base}assets/models/potted_plant_02/potted_plant_02.gltf`, g => {
    const src = g.scene, bb = new THREE.Box3().setFromObject(src), k = 1.7 / (bb.max.y - bb.min.y);
    src.traverse(o => { if (o.isMesh) { o.receiveShadow = true; if (o.material.map) o.material.map.anisotropy = 8; } });
    plantSpots.forEach(([x, z], i) => {
      const p = src.clone(); p.scale.setScalar(k); p.rotation.y = i * 1.7;
      p.position.set(x, -bb.min.y * k, z);
      const c = new THREE.Box3().setFromObject(p).getCenter(new THREE.Vector3()); p.position.x += x - c.x; p.position.z += z - c.z;
      scene.add(p);
    });
  }, undefined, e => console.error(e));

  /* ---------- shop fronts with automatic sliding doors ---------- */
  const doors = [];
  // place: { x, z } is the middle of the doorway on the wall line, ry the turn about y; local +z always points into the
  // lobby (ry 0: the lobby is on the +z side, as at SHAMZE; ry π: on the -z side; ry π/2: on the +x side). hw: half the width.
  // reach: how far across (|lx|) beyond the line is this shop; past it is someone else's floor (the bookstore's line runs on behind the clothing store)
  function storefront(store, { x = 0, z, ry = 0, hw = M.LX, reach = Infinity }, st) {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; scene.add(g);
    const d = M.T - .01, zc = .01 + d / 2, side = (hw - 3);
    box(side, M.LH, d, st.facade, -(3 + side / 2), M.LH / 2, zc, g);
    box(side, M.LH, d, st.facade, 3 + side / 2, M.LH / 2, zc, g);
    box(6, M.LH - 2.95, d, st.facade, 0, 2.95 + (M.LH - 2.95) / 2, zc, g);
    if (st.band) box(hw * 2, .12, .02, st.band, 0, 2.95, M.T + .01, g);
    // frame: posts, transom, sills
    [-3, -M.DW - .02, M.DW + .02, 3].forEach(x => box(.08, 2.95, d, alu, x, 2.95 / 2, zc, g));
    box(6, .1, d, alu, 0, 2.9, zc, g);
    [-1, 1].forEach(s => { box(3 - M.DW - .04, .1, d, alu, s * (M.DW + 1.5), .05, zc, g); });
    [-1, 1].forEach(s => plane(3 - M.DW - .1, 2.75, glass, s * (M.DW + (3 - M.DW) / 2), 1.47, .09, 0, 0, g));
    box(2 * M.DW, .015, .5, std(0x9aa0a6, .3, .9), 0, .008, .12, g); // threshold
    // door leaves (in front of the fixed panes, so they slide over them)
    const leaves = [-1, 1].map(s => {
      const L = new THREE.Group(); L.position.set(s * M.DW / 2, 0, .19); g.add(L);
      const fw = .05;
      box(fw, M.OH, .05, alu, -M.DW / 2 + fw / 2, M.OH / 2, 0, L); box(fw, M.OH, .05, alu, M.DW / 2 - fw / 2, M.OH / 2, 0, L);
      box(M.DW, .07, .05, alu, 0, .035, 0, L); box(M.DW, .05, .05, alu, 0, M.OH - .025, 0, L);
      plane(M.DW - .1, M.OH - .12, leafGlass, 0, M.OH / 2 + .01, 0, 0, 0, L);
      const band = plane(M.DW - .1, .09, st.strip, 0, 1.15, .028, 0, 0, L); band.castShadow = false;
      const band2 = plane(M.DW - .1, .09, st.strip, 0, 1.15, -.028, Math.PI, 0, L);
      return L;
    });
    // motion sensor with a status light
    box(.34, .08, .08, std(0x15171a, .4), 0, 3.03, M.T + .04, g);
    const led = new THREE.MeshBasicMaterial({ color: 0x33dd66 });
    mesh(new THREE.SphereGeometry(.014, 10, 8), led, .12, 3.03, M.T + .085, g);
    st.sign.position.set(0, st.signY || 3.72, M.T + .03); g.add(st.sign);
    if (st.extra) st.extra(g);
    const door = { store, g, leaves, led, open: 0, lock: false, x, z, ry, reach, cos: Math.cos(ry), sin: Math.sin(ry), armed: false };
    doors.push(door); return door;
  }
  // a point (x, z) in a door's own frame: lx across the doorway, lz how far out into the lobby (negative: inside the shop)
  const local = (d, x, z) => { const dx = x - d.x, dz = z - d.z; return { lx: dx * d.cos - dz * d.sin, lz: dx * d.sin + dz * d.cos }; };

  const shamzeSign = sign('SHAMZE STORE', 4.6, .75, '#111111', '#ffc400', null, .45);
  const dShamze = storefront('electronics', { z: M.Z0, ry: 0, reach: 12 }, {
    facade: std(0x1b1d21, .55, .2), band: std(0xffc400, .5), strip: new THREE.MeshBasicMaterial({ color: 0xffc400, side: THREE.DoubleSide }),
    sign: shamzeSign,
    extra: g => { const t = sign('מוצרי חשמל · טלוויזיות · מטבח', 3.4, .32, '#ffc400', '#111111', null, .3); t.position.set(0, 3.22, M.T + .03); g.add(t); },
  });
  const booksSign = sign('ספרים ועוד', 3.8, .85, '#1f4d3a', '#ffffff', null, .45);
  const dBooks = storefront('books', { z: M.Z1, ry: Math.PI, reach: M.LX }, {
    facade: std(0xece6da, .7), band: std(0x1f4d3a, .5), strip: new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide }),
    sign: booksSign, signY: 3.68,
    extra: g => { const t = sign('ספרים · מתנות · משחקים', 3, .3, '#1f4d3a', '#ffffff', null, .3); t.position.set(0, 3.12, M.T + .03); g.add(t); },
  });

  /* ---------- the bookstore's shop: the room (its stands and books are built by its own page, /books/) ---------- */
  const B0 = M.Z1, B1 = M.Z1 + M.BD, BZ = (B0 + B1) / 2, BH = 4;
  {
    const fl = pbr('okoume_veneer', 24 / 2.2, M.BD / 2.2, { roughness: .75, clearcoat: .35, clearcoatRoughness: .3 });
    plane(24, M.BD, fl, 0, 0, BZ, 0, -Math.PI / 2);
    plane(24, M.BD, std(0xf2efe9, .95), 0, BH, BZ, 0, Math.PI / 2);
    const wm = std(0xf1ebe0, .9);
    plane(24, BH, wm, 0, BH / 2, B1, Math.PI);
    plane(M.BD, BH, wm, -12, BH / 2, BZ, Math.PI / 2);
    plane(M.BD, BH, wm, 12, BH / 2, BZ, -Math.PI / 2);
    [-1, 1].forEach(s => plane(9, BH, wm, s * 7.5, BH / 2, B0));
    plane(6, BH - 2.95, wm, 0, (BH + 2.95) / 2, B0);
    const pm = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfff1dc, emissiveIntensity: 2 });
    for (let x = -9; x <= 9; x += 4.5) for (let z = B0 + 3; z <= B1 - 2; z += 3.5) plane(1.2, .6, pm, x, BH - .01, z, 0, Math.PI / 2);
    [[-5, BZ], [5, BZ]].forEach(([x, z]) => { const l = new THREE.PointLight(0xfff0dc, 6, 13, 1.6); l.position.set(x, BH - .4, z); scene.add(l); });
    const back = sign('ספרים ועוד', 4.2, .9, '#1f4d3a', '#ffffff', null, .3); back.position.set(0, 2.4, B1 - .04); scene.add(back);
  }

  // the shop floor seen through the glass: the bookstore page builds it in full, the others a light stand-in of the same layout
  if (here !== 'books') import('./books-store.js').then(m => m.buildBooksStore(scene, { base, proxy: true })).catch(e => console.error(e));

  /* ---------- בלגן שמח, the toy shop: its front on the -x wall of the lobby, and the room behind it ---------- */
  // (its shelves, boxes and toy stands are built by mall/toys-store.js: in full on /toys/, as a light stand-in elsewhere)
  const TX0 = -30, TX1 = -M.LX, TZ0 = 5, TZ1 = 21, TXC = (TX0 + TX1) / 2, TZC = (TZ0 + TZ1) / 2, TW = TX1 - TX0, TDP = TZ1 - TZ0, TH = 4;
  const FUN = ['#e6194b', '#3cb44b', '#4363d8', '#f58231', '#911eb4', '#00a6c8', '#ff4fa3'];
  // a sign whose letters each get their own colour (Hebrew letters stand alone, so they can be drawn one by one, right to left)
  function rainbowSign(s, w, h, bg, glow = .45) {
    const tex = canvasTex(1024, Math.round(1024 * h / w), (g, cw, ch) => {
      g.fillStyle = bg; g.fillRect(0, 0, cw, ch);
      g.fillStyle = '#ffffff'; for (let i = 0; i < 26; i++) { g.globalAlpha = .18; g.beginPath(); g.arc((i * 97) % cw, (i * 53) % ch, 6 + (i % 4) * 4, 0, 7); g.fill(); }
      g.globalAlpha = 1; g.font = `900 ${Math.round(ch * .66)}px system-ui, -apple-system, Arial, sans-serif`; g.textBaseline = 'middle'; g.textAlign = 'left'; g.direction = 'ltr';
      const cs = [...s], ws = cs.map(c => g.measureText(c).width), tot = ws.reduce((a, b) => a + b, 0); let x = cw / 2 + tot / 2;
      cs.forEach((c, i) => { x -= ws[i]; g.lineWidth = ch * .07; g.strokeStyle = '#ffffff'; g.strokeText(c, x, ch * .54); g.fillStyle = FUN[i % FUN.length]; g.fillText(c, x, ch * .54); });
    });
    const face = new THREE.MeshStandardMaterial({ map: tex, roughness: .55, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: glow });
    const side = std(0xff4fa3, .6);
    return new THREE.Mesh(new THREE.BoxGeometry(w, h, .05), [side, side, side, side, face, face]);
  }
  const dToys = storefront('toys', { x: -M.LX, z: LZ, ry: Math.PI / 2, hw: LD / 2 - M.T }, {
    facade: std(0xffd23f, .55), band: std(0xff4fa3, .5), strip: new THREE.MeshBasicMaterial({ color: 0xff4fa3, side: THREE.DoubleSide }),
    sign: rainbowSign('בלגן שמח', 4.4, .82, '#fff6d6'), signY: 3.7,
    extra: g => {
      const t = sign('צעצועים · משחקים · יצירה', 3, .3, '#4363d8', '#ffffff', null, .3); t.position.set(0, 3.12, M.T + .03); g.add(t);
      // confetti dots on the yellow panels either side of the doors, and a few balloons by the sign
      const dot = new THREE.CircleGeometry(1, 20);
      for (let i = 0; i < 34; i++) {
        const s = i % 2 ? 1 : -1, r = .07 + ((i * 7) % 5) * .025;
        const m = new THREE.Mesh(dot, new THREE.MeshStandardMaterial({ color: FUN[i % FUN.length], roughness: .5 }));
        m.scale.setScalar(r); m.position.set(s * (3.25 + ((i * 37) % 13) / 13 * 1.3), .3 + ((i * 53) % 29) / 29 * 4, M.T + .005); g.add(m);
      }
      [[-2.55, 3.9, 0], [-2.85, 3.55, 3], [2.6, 3.85, 1], [2.9, 3.5, 4], [-2.3, 3.45, 2], [2.35, 3.45, 6]].forEach(([bx, by, c]) => {
        const b = new THREE.Mesh(new THREE.SphereGeometry(.17, 16, 12), new THREE.MeshStandardMaterial({ color: FUN[c], roughness: .25, metalness: .05 }));
        b.scale.y = 1.18; b.position.set(bx, by, M.T + .22); g.add(b);
        const str = new THREE.Mesh(new THREE.CylinderGeometry(.004, .004, .45, 4), std(0xffffff, .8)); str.position.set(bx, by - .4, M.T + .22); g.add(str);
      });
    },
  });
  {
    // a soft play-mat floor, painted walls with a rainbow band, a white ceiling with round lights
    const mat = canvasTex(512, 512, (g, w, h) => {
      const c = ['#ffc4d2', '#bfe2ff', '#ffe597', '#c6ecbb'];
      for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { g.fillStyle = c[(i + j * 2 + (i ^ j)) % 4]; g.fillRect(i * w / 2, j * h / 2, w / 2, h / 2); }
      g.strokeStyle = 'rgba(0,0,0,.06)'; g.lineWidth = 3; g.strokeRect(0, 0, w, h); g.beginPath(); g.moveTo(w / 2, 0); g.lineTo(w / 2, h); g.moveTo(0, h / 2); g.lineTo(w, h / 2); g.stroke();
    });
    mat.wrapS = mat.wrapT = THREE.RepeatWrapping; mat.repeat.set(TW / 2, TDP / 2);
    plane(TW, TDP, std(0xffffff, .75, 0, { map: mat }), TXC, 0, TZC, 0, -Math.PI / 2);
    plane(TW, TDP, std(0xfbfaf7, .95), TXC, TH, TZC, 0, Math.PI / 2);
    const wallTex = (len, base) => {
      const t = canvasTex(1024, 512, (g, w, h) => {
        g.fillStyle = base; g.fillRect(0, 0, w, h);
        const band = ['#e6194b', '#f58231', '#ffd23f', '#3cb44b', '#4363d8', '#911eb4'];
        band.forEach((c, i) => { g.fillStyle = c; g.fillRect(0, h * .34 + i * 7, w, 7); });
        g.fillStyle = 'rgba(255,255,255,.55)'; for (let i = 0; i < 30; i++) { g.beginPath(); g.arc((i * 211) % w, h * .05 + ((i * 89) % 100) / 100 * h * .22, 5 + (i % 3) * 4, 0, 7); g.fill(); }
      });
      t.wrapS = THREE.RepeatWrapping; t.repeat.set(len / 8, 1); return std(0xffffff, .9, 0, { map: t });
    };
    plane(TDP, TH, wallTex(TDP, '#bfeee0'), TX0, TH / 2, TZC, Math.PI / 2);            // back wall
    plane(TW, TH, wallTex(TW, '#ffd9c7'), TXC, TH / 2, TZ0, 0);                        // the side by SHAMZE
    plane(TW, TH, wallTex(TW, '#cfe6ff'), TXC, TH / 2, TZ1, Math.PI);                  // the side by the bookstore
    const fw = std(0xfff2b8, .9);                                                       // the inside of the front, around the doors
    [-1, 1].forEach(s => plane((TDP - 6) / 2, TH, fw, TX1, TH / 2, LZ + s * (3 + (TDP - 6) / 4), -Math.PI / 2));
    plane(6, TH - 2.95, fw, TX1, (TH + 2.95) / 2, LZ, -Math.PI / 2);
    const pm = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfff4e2, emissiveIntensity: 2 });
    for (let x = TX0 + 3; x <= TX1 - 2; x += 4) for (let z = TZ0 + 3; z <= TZ1 - 2; z += 3.4) { const c = mesh(new THREE.CircleGeometry(.36, 28), pm, x, TH - .01, z); c.rotation.x = Math.PI / 2; }
    [[TXC - 1.5, TZC - 3.5], [TXC - 1.5, TZC + 3.5]].forEach(([x, z]) => { const l = new THREE.PointLight(0xfff2e2, 7, 14, 1.6); l.position.set(x, TH - .4, z); scene.add(l); });
  }
  // the shop floor seen through the glass: the toy shop page builds it in full, the others a light stand-in of the same layout
  if (here !== 'toys') import('./toys-store.js').then(m => m.buildToysStore(scene, { base, proxy: true })).catch(e => console.error(e));

  /* ---------- אופנה ועוד, the clothing store: its front on the wing's z = 18 side, the room behind it ---------- */
  // (its racks, clothes, mannequins and fitting rooms are built by mall/clothes-store.js: in full on /clothes/, as a light stand-in elsewhere)
  const CX0 = M.LX, CX1 = M.EX, CZ0 = M.Z1, CZ1 = M.Z1 + 16, CXC = (CX0 + CX1) / 2, CZC = (CZ0 + CZ1) / 2, CW = CX1 - CX0, CD = CZ1 - CZ0, CH = 4;
  const dClothes = storefront('clothes', { x: CXC, z: M.Z1, ry: Math.PI, hw: CW / 2, reach: CW / 2 }, {
    facade: std(0xead9cc, .75), band: std(0xa8442f, .5), strip: new THREE.MeshBasicMaterial({ color: 0xa8442f, side: THREE.DoubleSide }),
    sign: sign('אופנה ועוד', 3.8, .85, '#a8442f', '#fff6ee', null, .45), signY: 3.68,
    extra: g => { const t = sign('נשים · גברים · ילדים · נעליים · תיקים', 3.2, .3, '#3b2a24', '#f3e6dc', null, .3); t.position.set(0, 3.12, M.T + .03); g.add(t); },
  });
  {
    // light oak floor, warm white walls with a terracotta band, a white ceiling with long light panels
    const fl = pbr('okoume_veneer', CW / 2.2, CD / 2.2, { roughness: .7, clearcoat: .3, clearcoatRoughness: .3, color: 0xf3e9de });
    plane(CW, CD, fl, CXC, 0, CZC, 0, -Math.PI / 2);
    plane(CW, CD, std(0xf7f4f0, .95), CXC, CH, CZC, 0, Math.PI / 2);
    const wm = std(0xf4ede6, .92), bandM = std(0xa8442f, .6);
    plane(CW, CH, wm, CXC, CH / 2, CZ1, Math.PI);                       // back wall
    plane(CD, CH, wm, CX0, CH / 2, CZC, Math.PI / 2);                   // the bookstore side
    plane(CD, CH, wm, CX1, CH / 2, CZC, -Math.PI / 2);                  // the entrance side
    box(CW, .08, .02, bandM, CXC, 3.05, CZ1 - .012); box(.02, .08, CD, bandM, CX0 + .012, 3.05, CZC); box(.02, .08, CD, bandM, CX1 - .012, 3.05, CZC);
    [-1, 1].forEach(s => plane((CW - 6) / 2, CH, wm, CXC + s * (3 + (CW - 6) / 4), CH / 2, CZ0));   // the inside of the front
    plane(6, CH - 2.95, wm, CXC, (CH + 2.95) / 2, CZ0);
    const pm = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfff3e4, emissiveIntensity: 2 });
    for (let x = CX0 + 3; x <= CX1 - 2; x += 5) for (let z = CZ0 + 3; z <= CZ1 - 2; z += 4) plane(2.2, .3, pm, x, CH - .01, z, 0, Math.PI / 2);
    [[CXC - 4, CZC], [CXC + 4, CZC]].forEach(([x, z]) => { const l = new THREE.PointLight(0xfff1e2, 7, 14, 1.6); l.position.set(x, CH - .4, z); scene.add(l); });
  }
  // the shop floor seen through the glass: the clothing store page builds it in full, the others a light stand-in of the same layout
  if (here !== 'clothes') import('./clothes-store.js').then(m => m.buildClothesStore(scene, { base, proxy: true })).catch(e => console.error(e));

  /* ---------- walking ---------- */
  // the doorway of a front: just inside the shop up to just out in the lobby, between the posts (in the door's own frame)
  const gap = (d, x, z, R) => { const { lx, lz } = local(d, x, z); return Math.abs(lx) <= M.DW - R && lz > -R - .05 && lz < M.T + R + .05; };
  // the lobby, an open doorway, the first steps into SHAMZE (its own page has the rest of it), the bookstore's, toy shop's and clothing store's floors
  const extraWalk = [];   // more floor added by a page (the lobby page's courtyard): functions (x, z, R) => true where one may stand
  function walkable(x, z, R = .3) {
    let ok = false;
    if (z >= M.Z0 + M.T + R && z <= M.Z1 - M.T - R && x >= -M.LX + M.T + R && x <= M.EX - R) ok = true;
    else if (gap(dShamze, x, z, R)) ok = dShamze.open > .85;
    else if (gap(dBooks, x, z, R)) ok = dBooks.open > .85;
    else if (gap(dToys, x, z, R)) ok = dToys.open > .85;
    else if (gap(dClothes, x, z, R)) ok = dClothes.open > .85;
    else if (here !== 'electronics' && z < M.Z0 && z >= M.Z0 - 3.4 && Math.abs(x) <= 3.2) ok = true;
    else if (z >= B0 + R && z <= B1 - R && Math.abs(x) <= 12 - R) ok = true;
    else if (x >= TX0 + R && x <= TX1 - R && z >= TZ0 + R && z <= TZ1 - R) ok = true;
    else if (x >= CX0 + R && x <= CX1 - R && z >= CZ0 + R && z <= CZ1 - R) ok = true;
    else if (extraWalk.some(f => f(x, z, R))) ok = true;
    if (!ok) return false;
    for (const b of colliders) if (x > b.min.x - R && x < b.max.x + R && z > b.min.z - R && z < b.max.z + R) return false;
    return true;
  }

  /* ---------- toast (short messages at the bottom) ---------- */
  const toastEl = document.createElement('div');
  toastEl.style.cssText = 'position:fixed;left:50%;bottom:110px;transform:translateX(-50%);background:rgba(15,15,20,.85);color:#fff;padding:9px 18px;border-radius:20px;font:600 15px system-ui,sans-serif;display:none;z-index:40;pointer-events:none;direction:rtl';
  document.body.appendChild(toastEl);
  let toastT = 0;
  function toast(s, secs = 2.5) { toastEl.textContent = s; toastEl.style.display = 'block'; toastT = secs; }

  /* ---------- full-screen button (top-left corner, on every page) ---------- */
  const fsOk = document.fullscreenEnabled || document.webkitFullscreenEnabled;
  const fsEl = () => document.fullscreenElement || document.webkitFullscreenElement;
  const fsEnter = () => { const r = document.documentElement; return (r.requestFullscreen || r.webkitRequestFullscreen)?.call(r)?.catch?.(() => {}); };
  const fsExit = () => (document.exitFullscreen || document.webkitExitFullscreen)?.call(document)?.catch?.(() => {});
  if (fsOk) {
    const ICON_IN = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"><path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/></svg>';
    const ICON_OUT = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"><path d="M9 4v5H4M20 9h-5V4M15 20v-5h5M4 15h5v5"/></svg>';
    const fsBtn = document.createElement('button');
    fsBtn.style.cssText = 'position:fixed;top:10px;left:10px;width:42px;height:42px;border:0;border-radius:10px;background:rgba(0,0,0,.5);display:flex;align-items:center;justify-content:center;cursor:pointer;z-index:60;padding:0;backdrop-filter:blur(4px)';
    const sync = () => { const on = !!fsEl(); fsBtn.innerHTML = on ? ICON_OUT : ICON_IN; fsBtn.title = on ? 'יציאה ממסך מלא' : 'מסך מלא'; fsBtn.setAttribute('aria-label', fsBtn.title); };
    sync(); document.addEventListener('fullscreenchange', sync); document.addEventListener('webkitfullscreenchange', sync);
    fsBtn.addEventListener('click', e => { e.stopPropagation(); fsEl() ? fsExit() : fsEnter(); fsBtn.blur(); });
    fsBtn.addEventListener('keydown', e => e.preventDefault());   // Space / Enter belong to the game, not to the button
    document.body.appendChild(fsBtn);
  }

  /* ---------- hand-over between the pages ---------- */
  // doors this page answers for: on the lobby page every shop's, on a shop page only its own
  const owned = doors.filter(d => here === 'lobby' || here === d.store);
  const homeOf = d => here === 'lobby' ? 'lobby' : d.store;
  // beyond the door's line and within its front's width is the shop; anywhere else counts as the lobby side
  // (the clothing store sits beyond the bookstore's line too, but east of its front)
  const sideOf = (d, p) => { const { lx, lz } = local(d, p.x, p.z); return lz > 0 || Math.abs(lx) > d.reach ? 'lobby' : d.store; };
  const inZone = (d, p) => { const { lx, lz } = local(d, p.x, p.z); return Math.abs(lx) < 2.4 && lz > -2.6 && lz < 2.8; };
  const urlOf = name => new URL(`../${name}/`, location.href).href;
  setTimeout(() => new Set(owned.map(d => here === 'lobby' ? d.store : 'lobby')).forEach(n => {
    const l = document.createElement('link'); l.rel = 'prefetch'; l.href = urlOf(n); document.head.appendChild(l);
  }), 3000);

  let arrival = null;
  try {
    const s = JSON.parse(sessionStorage.getItem(KEY) || 'null');
    sessionStorage.removeItem(KEY);
    if (s && s.to === here && Date.now() - s.t < 15000) arrival = s;
  } catch (e) { }
  const shotEl = document.getElementById('mallShot');
  const mall = { doors, colliders, walkable, toast, frozen: false, arrival, shamzeDoor: dShamze, booksDoor: dBooks, toysDoor: dToys, clothesDoor: dClothes, urlOf, entrance, extraWalk };
  let frames = 0, waitT = 0, fadeT = -1, carried = null, carryT = 0, keysRef = null, goTo = null, leaving = false;

  // put the camera where the last page left it; returns the saved state (or null on a normal visit)
  mall.arrive = (camera, keys) => {
    if (!arrival) { document.documentElement.classList.remove('arriving'); return null; }
    camera.position.set(arrival.x, arrival.y, arrival.z);
    camera.rotation.set(arrival.pitch, arrival.yaw, 0, 'YXZ');
    keysRef = keys; carried = new Set(arrival.keys || []);
    carried.forEach(k => keys[k] = true);
    // a key that is really still held keeps auto-repeating; one let go during the load is released after a moment
    addEventListener('keydown', e => carried && carried.delete(e.code), true);
    addEventListener('keyup', e => carried && carried.delete(e.code), true);
    doors.forEach(d => { d.open = (arrival.doors || {})[d.store] || 0; });
    // a new page always leaves full screen; the browser lets us go back in on the next key press or click
    if (arrival.fs && fsOk && !fsEl()) {
      const back = () => { removeEventListener('keydown', back, true); removeEventListener('pointerdown', back, true); if (!fsEl()) fsEnter(); };
      addEventListener('keydown', back, true); addEventListener('pointerdown', back, true);
    }
    mall.frozen = true;
    return arrival;
  };

  mall.update = (dt, pos, { lock = false, lockMsg = '' } = {}) => {
    for (const d of doors) {
      const mine = owned.includes(d), zone = mine && inZone(d, pos);
      d.lock = here !== 'lobby' && lock;
      if (zone && d.lock && !d.warned) { toast(lockMsg, 3); d.warned = true; }
      if (!zone) d.warned = false;
      // hand over: the door starts opening for you on this page's side, or you walk away from it on the far side
      if (mine && !mall.frozen && !goTo) {
        if (sideOf(d, pos) === homeOf(d)) { if (!zone) d.armed = true; else if (d.armed && !d.lock) goTo = here === 'lobby' ? d.store : 'lobby'; }
        else if (!zone) goTo = here === 'lobby' ? d.store : 'lobby';
      }
      const goal = zone && !d.lock ? 1 : 0;
      d.open = goal > d.open ? Math.min(1, d.open + dt / .55) : Math.max(0, d.open - dt / .9);
      const e = d.open * d.open * (3 - 2 * d.open);
      d.leaves[0].position.x = -M.DW / 2 - e * (M.DW - .06);
      d.leaves[1].position.x = M.DW / 2 + e * (M.DW - .06);
      d.led.color.set(d.lock ? 0xff3344 : 0x33dd66);
    }
    if (toastT > 0 && (toastT -= dt) <= 0) toastEl.style.display = 'none';
    if (carried && !mall.frozen && (carryT += dt) > .6) { carried.forEach(k => keysRef[k] = false); carried = null; }
  };

  // call right after rendering a frame: fades the arrival still out, and does a pending hand-over
  mall.afterRender = (dt, camera, keys, extra = {}) => {
    frames++;
    if (arrival && fadeT < 0 && fadeT > -2) {
      waitT += dt;
      if (frames > 3 && (loadsPending === 0 || waitT > 2.5)) { fadeT = 0; mall.frozen = false; }
    }
    if (fadeT >= 0 && shotEl) {
      fadeT += dt; shotEl.style.opacity = Math.max(0, 1 - fadeT / .35);
      if (fadeT > .35) { shotEl.remove(); document.documentElement.classList.remove('arriving'); fadeT = -2; }
    }
    if (arrival && carried === null && fadeT === -2 && arrival.locked && !mall.lockTold) { mall.lockTold = true; toast('לחצו על המסך כדי להמשיך להסתכל עם העכבר', 3); }
    if (!goTo || leaving) return;
    leaving = true; mall.frozen = true;
    let shot = '';
    try {
      const c = document.createElement('canvas'); c.width = innerWidth; c.height = innerHeight;
      c.getContext('2d').drawImage(renderer.domElement, 0, 0, c.width, c.height);
      shot = c.toDataURL('image/jpeg', .85);
    } catch (e) { }
    const state = {
      to: goTo, t: Date.now(), x: camera.position.x, y: camera.position.y, z: camera.position.z, yaw: camera.rotation.y, pitch: camera.rotation.x,
      keys: Object.keys(keys).filter(k => keys[k]), doors: Object.fromEntries(doors.map(d => [d.store, d.open])), locked: !!document.pointerLockElement, fs: !!fsEl(), ...extra,
    };
    try { sessionStorage.setItem(KEY, JSON.stringify({ ...state, shot })); }
    catch (e) { try { sessionStorage.setItem(KEY, JSON.stringify(state)); } catch (e2) { } }
    location.replace(urlOf(goTo));
  };

  return mall;
}

export function shamzeProxy(scene, base = '') {
  const W = 24, D = 16, H = 4;
  const texLoader = new THREE.TextureLoader();
  const std = (color, roughness = .5, metalness = 0, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness, metalness, ...extra });
  const pbr = (name, rx, ry, extra = {}) => {
    const load = (s, srgb) => { const t = texLoader.load(`${base}assets/textures/${name}_${s}.jpg`); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); if (srgb) t.colorSpace = THREE.SRGBColorSpace; return t; };
    return new THREE.MeshPhysicalMaterial({ map: load('diff', true), normalMap: load('nor'), roughnessMap: load('rough'), ...extra });
  };
  const add = (geo, mat, x, y, z, rx = 0, ry = 0) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.rotation.set(rx, ry, 0); m.receiveShadow = true; scene.add(m); return m; };
  const fm = pbr('marble_01', W / 2.5, D / 2.5, { roughness: 1, clearcoat: .8, clearcoatRoughness: .08 }); fm.normalScale.set(.6, .6);
  add(new THREE.PlaneGeometry(W, D), fm, 0, 0, 0, -Math.PI / 2);
  add(new THREE.PlaneGeometry(W, D), std(0xc9cbcd, .95), 0, H, 0, Math.PI / 2);
  const wm = pbr('beige_wall_001', W / 3, H / 3, { roughness: 1 });
  add(new THREE.PlaneGeometry(W, H), wm, 0, H / 2, -D / 2);
  add(new THREE.PlaneGeometry(D, H), wm, -W / 2, H / 2, 0, 0, Math.PI / 2);
  add(new THREE.PlaneGeometry(D, H), wm, W / 2, H / 2, 0, 0, -Math.PI / 2);
  const pm = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xffffff, emissiveIntensity: 2.2 });
  for (let x = -9; x <= 9; x += 3) for (let z = -6; z <= 6; z += 3) add(new THREE.PlaneGeometry(1.2, .6), pm, x, H - .01, z, Math.PI / 2);
  [[-6, 0], [0, 0], [6, 0], [0, -5], [0, 5]].forEach(([x, z]) => { const l = new THREE.PointLight(0xfff2e0, 6, 9, 1.6); l.position.set(x, H - .4, z); scene.add(l); });
  // TV wall with glowing screens
  add(new THREE.BoxGeometry(W - 1, 3.1, .06), std(0x23262b, .7), 0, 1.95, -D / 2 + .04);
  const scr = ['#2b6cb0', '#c05621', '#2f855a', '#6b46c1', '#b83280', '#2c7a7b'];
  let x = -9.8; [43, 50, 55, 65, 75, 55, 50].forEach((inch, i) => { const w = inch * .0221; add(new THREE.PlaneGeometry(w, w * .5625), new THREE.MeshBasicMaterial({ color: scr[i % scr.length] }), x + w / 2, 1.45, -D / 2 + .12); x += w + .35; });
  x = -9.2; [55, 65, 75, 85, 65, 55].forEach((inch, i) => { const w = inch * .0221; add(new THREE.PlaneGeometry(w, w * .5625), new THREE.MeshBasicMaterial({ color: scr[(i + 3) % scr.length] }), x + w / 2, 2.75, -D / 2 + .12); x += w + .55; });
  // gondolas and appliance rows as plain blocks
  const shelf = std(0xdcdfe2, .35, .6), goods = std(0x8d939b, .6);
  [-8.3, -5.6, -2.9].forEach(gx => { add(new THREE.BoxGeometry(.9, 1.6, 8), shelf, gx, .8, -.5); add(new THREE.BoxGeometry(1, 1.2, 7.6), goods, gx, .9, -.5); });
  add(new THREE.BoxGeometry(.8, .9, 9), std(0xf3f3f1, .3), W / 2 - .45, .45, 0);
  // plants by the entrance
  const pot = std(0x3a3f45, .6), leaf = std(0x3f7d3a, .8);
  [-3.7, 3.7].forEach(px => { add(new THREE.CylinderGeometry(.25, .2, .5, 16), pot, px, .25, 7.3); add(new THREE.SphereGeometry(.45, 14, 10), leaf, px, 1, 7.3); });
}
