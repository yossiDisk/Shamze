/* The courtyard outside the mall entrance (lobby page only): automatic sliding doors out of the wing's +x end into an
   enclosed stone courtyard — stone paving, sandstone walls, a fountain, two raised lawn beds, benches and street lamps,
   under a real photographed sky. Textures, skies and the lamp model are CC0 from Poly Haven (mall/assets/courtyard/).
   The weather changes on its own: sun → partly cloudy → cloudy → rain → thunderstorm → rain → clearing with a rainbow → sun → hamsin.
   It follows the wall clock, so it is the same on every visit at the same moment and carries on across page changes.
   Its sounds are heard outside, and inside only faintly while the doors stand open; with the doors shut the lobby is quiet.
   The courtyard's files load with their own loading manager after the page is up, so they never hold up the arrival.
   Usage (lobby/index.html): const yard = buildCourtyard(scene, mall, base); then yard.update(dt, camera.position) every frame. */
import * as THREE from 'three';
import { RGBELoader } from 'three/addons/loaders/RGBELoader.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { Reflector } from 'three/addons/objects/Reflector.js';

const X0 = 30.14, X1 = 46, Z0 = -1, Z1 = 27, XC = (X0 + X1) / 2, ZC = (Z0 + Z1) / 2;   // the yard (the facade is at x = X0)
const WT = .5, WH = 3.6, CAN_X = 33.4;                                                    // garden walls: thickness, height; canopy depth

const SEQ = [['sun', 50], ['partly', 40], ['cloudy', 35], ['rain', 40], ['storm', 40], ['rain', 25], ['rainbow', 40], ['sun', 45], ['hamsin', 40]];
const NAME = { sun: 'שמשי', partly: 'מעונן חלקית', cloudy: 'מעונן', rain: 'גשם', storm: 'סופת רעמים', rainbow: 'מתבהר', hamsin: 'חמסין' };
const ICON = { sun: '☀️', partly: '⛅', cloudy: '☁️', rain: '🌧️', storm: '⛈️', rainbow: '🌈', hamsin: '🌫️' };
const LOOK = {
  //        overcast  sky light  light rain wind wet  haze bow  temp  tint (r, g, b)
  sun:     [0,        1.05,      1,    0,   .15, 0,   0,   0,   26,   1, 1, 1],
  partly:  [.35,      .95,       .93,  0,   .3,  0,   0,   0,   22,   1, 1, 1],
  cloudy:  [1,        .9,        .74,  0,   .45, 0,   .1,  0,   18,   .97, .99, 1.03],
  rain:    [1,        .5,        .58,  .6,  .55, 1,   .25, 0,   15,   .95, .98, 1.04],
  storm:   [1,        .27,       .44,  1,   1,   1,   .35, 0,   13,   .92, .96, 1.06],
  rainbow: [.25,      .95,       .9,   0,   .2,  .55, 0,   1,   17,   1, 1, 1],
  hamsin:  [.15,      .9,        .82,  0,   .6,  0,   1,   0,   35,   1.08, .94, .74],
};
const TOTAL = SEQ.reduce((a, s) => a + s[1], 0), BLEND = 9;

export function buildCourtyard(scene, mall, base = '') {
  const E = mall.entrance;                                    // { x, z, w, h, leafW, glass, alu }
  const A = base + 'assets/courtyard/';
  const yard = new THREE.Group(); scene.add(yard);
  const lit = [];                                             // outdoor materials whose colour follows the daylight
  const mgr = new THREE.LoadingManager();
  const texL = new THREE.TextureLoader(mgr);
  const later = [];                                           // loads started once the page has settled
  const std = (color, roughness = .6, metalness = 0, extra = {}) => {
    const m = new THREE.MeshStandardMaterial({ color, roughness, metalness, ...extra }); lit.push([m, m.color.clone()]); return m;
  };
  // a Poly Haven texture set, loaded later; until then the material shows a plain colour close to it
  function pbr(name, rx, ry, color, tintTo = 0xffffff, dir = A) {
    const m = std(color, 1, 0);
    later.push(() => {
      const load = (s, srgb) => { const t = texL.load(`${dir}${name}_${s}.jpg`); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); t.anisotropy = 8; if (srgb) t.colorSpace = THREE.SRGBColorSpace; return t; };
      m.map = load('diff', true); m.normalMap = load('nor'); m.roughnessMap = load('rough');
      lit.find(l => l[0] === m)[1].set(tintTo); m.needsUpdate = true;
    });
    return m;
  }
  const mesh = (geo, mat, x = 0, y = 0, z = 0, parent = yard) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); parent.add(m); return m; };
  const box = (w, h, d, mat, x, y, z, parent) => mesh(new THREE.BoxGeometry(w, h, d), mat, x, y, z, parent);
  const plane = (w, h, mat, x, y, z, ry = 0, rx = 0, parent = yard) => { const m = mesh(new THREE.PlaneGeometry(w, h), mat, x, y, z, parent); m.rotation.set(rx, ry, 0); return m; };
  const solid = (o, pad = .02) => { o.updateMatrixWorld(true); mall.colliders.push(new THREE.Box3().setFromObject(o).expandByScalar(pad)); };
  // a box whose texture keeps its real-world scale on every face
  function sbox(w, h, d, mat, x, y, z, s = 2) {
    const g = new THREE.BoxGeometry(w, h, d), uv = g.attributes.uv, nrm = g.attributes.normal;
    for (let i = 0; i < uv.count; i++) {
      const nx = Math.abs(nrm.getX(i)), ny = Math.abs(nrm.getY(i));
      uv.setXY(i, uv.getX(i) * (nx > .5 ? d : w) / s, uv.getY(i) * (ny > .5 ? d : h) / s);
    }
    return mesh(g, mat, x, y, z);
  }

  /* ---------- the sky: two photographed skies (partly cloudy, overcast), blended by the weather ---------- */
  const SKY_C = new THREE.Vector3(XC, 0, ZC), SKY_R = 58;
  const skyU = {
    uClear: { value: null }, uOver: { value: null }, uHave: { value: 0 }, uMix: { value: 0 }, uLight: { value: 1 },
    uTint: { value: new THREE.Color(1, 1, 1) }, uHaze: { value: 0 }, uFlash: { value: 0 }, uC: { value: SKY_C }, uRot: { value: 1.9 },
  };
  const sky = new THREE.Mesh(new THREE.SphereGeometry(SKY_R, 64, 32), new THREE.ShaderMaterial({
    uniforms: skyU, side: THREE.BackSide, depthWrite: false,
    vertexShader: `varying vec3 vP; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vP = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: `uniform sampler2D uClear, uOver; uniform float uHave, uMix, uLight, uHaze, uFlash, uRot; uniform vec3 uTint, uC; varying vec3 vP;
      void main(){
        vec3 d = normalize(vP - uC);
        float a = atan(d.z, d.x) + uRot;
        vec2 uv = vec2(fract(a / 6.2831853 + .5), clamp(asin(clamp(d.y, -1., 1.)) / 3.1415927 + .5, .502, 1.));
        vec3 c = mix(vec3(.80, .87, .94), vec3(.36, .55, .80), pow(max(d.y, 0.), .5));
        if (uHave > .5) c = mix(texture2D(uClear, uv).rgb, texture2D(uOver, uv).rgb * 1.15, uMix);
        c *= uLight * uTint;
        c = mix(c, vec3(.82, .68, .46) * uLight, uHaze * .55 * (1. - pow(max(d.y, 0.), .7) * .6));
        c = mix(c, vec3(.9, .93, 1.), uFlash * .6);
        gl_FragColor = vec4(c, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  }));
  sky.position.copy(SKY_C); sky.frustumCulled = false; sky.renderOrder = -2; scene.add(sky);
  later.push(() => {
    const rl = new RGBELoader(mgr); let n = 0;
    const done = () => { if (++n === 2) skyU.uHave.value = 1; };
    const refl = t => { t.mapping = THREE.EquirectangularReflectionMapping; return t; };
    rl.load(A + 'sky/kloofendal_48d_partly_cloudy_puresky.hdr', t => { skyU.uClear.value = refl(t); done(); });
    rl.load(A + 'sky/kloofendal_overcast_puresky.hdr', t => { skyU.uOver.value = refl(t); done(); });
  });
  // a faint rainbow after the rain, low in the sky
  const bowU = { uA: { value: 0 } };
  const bow = new THREE.Mesh(new THREE.RingGeometry(30, 33, 128, 1, 0, Math.PI), new THREE.ShaderMaterial({
    uniforms: bowU, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    vertexShader: `varying float vR; void main(){ vR = (length(position.xy) - 30.) / 3.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,
    fragmentShader: `uniform float uA; varying float vR;
      void main(){ vec3 c = clamp(abs(mod(vR * 5. + vec3(0., 4., 2.), 6.) - 3.) - 1., 0., 1.);
        float a = uA * sin(clamp(vR, 0., 1.) * 3.14159) * .38; gl_FragColor = vec4(c * a, a); }`,
  }));
  bow.position.set(XC + 50, -10, ZC - 8); bow.rotation.y = -Math.PI / 2 + .2; bow.visible = false; scene.add(bow);

  /* ---------- the ground, the walls, the mall's facade ---------- */
  const pave = pbr('precast_stone_paving', (X1 - X0) / 1.5, (Z1 - Z0) / 1.5, 0x9c968c, 0xdcdad6);
  plane(X1 - X0, Z1 - Z0, pave, XC, 0, ZC, 0, -Math.PI / 2);
  const stone = pbr('white_sandstone_blocks_02', 1, 1, 0xd6cdbd, 0xf4f1ec);
  const metal = std(0x23262b, .45, .6);
  [[XC, Z0 + WT / 2, X1 - X0, WT], [XC, Z1 - WT / 2, X1 - X0, WT], [X1 - WT / 2, ZC, WT, Z1 - Z0]].forEach(([x, z, w, d]) => {
    solid(sbox(w, WH, d, stone, x, WH / 2, z, 1.7));
    box(w + .06, .08, d + .06, metal, x, WH + .04, z);
  });
  const FH = 7.2, ez0 = E.z - E.w / 2, ez1 = E.z + E.w / 2;
  const faceGeo = (w, h) => { const g = new THREE.PlaneGeometry(w, h), uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * w / 1.7, uv.getY(i) * h / 1.7); return g; };
  [[ez0 - Z0, FH, (Z0 + ez0) / 2, FH / 2], [Z1 - ez1, FH, (ez1 + Z1) / 2, FH / 2], [E.w, FH - E.h, E.z, (FH + E.h) / 2]].forEach(([w, h, z, y]) => {
    const m = new THREE.Mesh(faceGeo(w, h), stone); m.position.set(X0, y, z); m.rotation.y = Math.PI / 2; yard.add(m);
  });
  box(.3, .3, Z1 - Z0, metal, X0 + .15, FH - .15, ZC);
  const reveal = std(0x8d9298, .35, .8);
  [ez0, ez1].forEach(z => plane(.16, E.h, reveal, X0 - .06, E.h / 2, z, z < E.z ? 0 : Math.PI));
  plane(.16, E.w, reveal, X0 - .06, E.h - .001, E.z, 0, Math.PI / 2);
  {
    const c = document.createElement('canvas'); c.width = 1024; c.height = 192;
    const g = c.getContext('2d'); g.font = '800 128px system-ui, -apple-system, "Helvetica Neue", Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillStyle = '#16181b'; g.fillText('SHAMZE', 362, 100); g.fillStyle = '#e8b400'; g.fillText('MALL', 812, 100);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
    plane(7, 1.3, new THREE.MeshStandardMaterial({ map: t, transparent: true, roughness: .4, metalness: .3, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: .12 }), X0 + .05, 5.55, E.z, Math.PI / 2);
  }
  box(CAN_X - X0, .2, 8.4, metal, (X0 + CAN_X) / 2, 3.55, E.z);
  box(CAN_X - X0 - .1, .02, 8.2, new THREE.MeshStandardMaterial({ color: 0xf4f4f4, emissive: 0xfff0d8, emissiveIntensity: .5 }), (X0 + CAN_X) / 2, 3.44, E.z);
  [E.z - 3.9, E.z + 3.9].forEach(z => solid(box(.14, 3.45, .14, metal, CAN_X - .2, 1.72, z)));
  plane(2.8, 1.8, std(0x2b2d30, .95), X0 + 1.5, .006, E.z, 0, -Math.PI / 2);

  /* ---------- the sliding doors ---------- */
  const leaves = [-1, 1].map(s => {
    const L = new THREE.Group(); L.position.set(E.x + .08, 0, E.z + s * E.leafW / 2); yard.add(L);
    const fw = .05, H = E.h - .06;
    box(.05, H, fw, E.alu, 0, H / 2, -E.leafW / 2 + fw / 2, L); box(.05, H, fw, E.alu, 0, H / 2, E.leafW / 2 - fw / 2, L);
    box(.05, .07, E.leafW, E.alu, 0, .035, 0, L); box(.05, .05, E.leafW, E.alu, 0, H - .025, 0, L);
    plane(E.leafW - .1, H - .12, E.glass, 0, H / 2, 0, Math.PI / 2, 0, L);
    box(.06, .9, .04, E.alu, 0, 1.05, -s * (E.leafW / 2 - .16), L);
    return L;
  });
  let doorOpen = 0;

  /* ---------- the fountain ---------- */
  const FX = 39, FZ = ZC;
  {
    const f = new THREE.Group(); f.position.set(FX, 0, FZ); yard.add(f);
    const prof = [[1.75, 0], [2.1, 0], [2.1, .48], [2.16, .5], [2.16, .56], [1.88, .56], [1.86, .3], [0, .3]].map(([r, y]) => new THREE.Vector2(r, y));
    const basin = new THREE.LatheGeometry(prof, 72); { const uv = basin.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 5, uv.getY(i)); }
    mesh(basin, stone, 0, 0, 0, f);
    mesh(new THREE.LatheGeometry([[0, 1.5], [.55, 1.5], [.62, 1.42], [.2, 1.3], [.17, .3], [.3, .3]].map(([r, y]) => new THREE.Vector2(r, y)), 48), stone, 0, 0, 0, f);
  }
  // procedural textures for the water: a soft wind ripple, rain-drop rings, streaks of falling water, foam
  const tex = (w, h, draw, rep = [1, 1], srgb = false) => {
    const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...rep); t.anisotropy = 8; if (srgb) t.colorSpace = THREE.SRGBColorSpace; return t;
  };
  const normalTex = (N, height, rep) => tex(N, N, (g) => {          // a normal map from a tiling height function
    const H = new Float32Array(N * N); for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) H[y * N + x] = height(x, y);
    const im = g.createImageData(N, N);
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      const dx = H[y * N + (x + 1) % N] - H[y * N + (x + N - 1) % N], dy = H[((y + 1) % N) * N + x] - H[((y + N - 1) % N) * N + x];
      const i = (y * N + x) * 4; im.data[i] = 128 - dx * 127; im.data[i + 1] = 128 - dy * 127; im.data[i + 2] = 255; im.data[i + 3] = 255;
    }
    g.putImageData(im, 0, 0);
  }, rep);
  const waterN = normalTex(256, (x, y) => {
    let h = 0; [[3, 1, 0], [-2, 3, 1.3], [5, -2, 2.1], [1, -6, .7], [-7, -3, 2.9], [9, 4, 1.1], [-4, 9, .2]].forEach(([kx, ky, ph]) => {
      h += Math.cos((kx * x + ky * y) / 256 * Math.PI * 2 + ph) / Math.hypot(kx, ky); }); return h * .9;
  }, [2.5, 2.5]);
  const drops = Array.from({ length: 40 }, () => [Math.random() * 256, Math.random() * 256, 4 + Math.random() * 16]);
  const rippleN = normalTex(256, (x, y) => {                       // rings spreading from raindrops (wrapped so it tiles)
    let h = 0; for (const [cx, cy, r] of drops) {
      let dx = Math.abs(x - cx), dy = Math.abs(y - cy); dx = Math.min(dx, 256 - dx); dy = Math.min(dy, 256 - dy);
      const d = Math.hypot(dx, dy) - r; if (Math.abs(d) < 5) h += Math.cos(d / 5 * Math.PI * 1.5) * (1 - Math.abs(d) / 5) * (1 - r / 24);
    } return h * 1.6;
  }, [3, 3]);
  const streak = tex(128, 256, (g, w, h) => {                       // falling water: bright threads on black (used as alpha)
    g.fillStyle = '#000'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 90; i++) {
      const x = Math.random() * w, y = Math.random() * h, l = 40 + Math.random() * 180, a = .25 + Math.random() * .6;
      const gr = g.createLinearGradient(0, y, 0, y + l); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(.5, `rgba(255,255,255,${a})`); gr.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = gr; g.fillRect(x, y, 1 + Math.random() * 2.5, l); g.fillRect(x, y - h, 1 + Math.random() * 2.5, l);
    }
    g.fillStyle = 'rgba(255,255,255,.14)'; g.fillRect(0, 0, w, h);
  }, [6, 1]);
  const foam = tex(256, 256, (g, w, h) => {
    g.fillStyle = '#000'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 900; i++) {                               // soft, overlapping bubbles: denser near the inner edge (v = 0)
      const x = Math.random() * w, y = Math.pow(Math.random(), 1.6) * h, r = 2 + Math.random() * 9, a = (.08 + Math.random() * .22) * (1 - y / h);
      const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, `rgba(255,255,255,${a})`); gr.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r);
    }
  }, [3, 1]);
  const water = new THREE.MeshPhysicalMaterial({ color: 0x1b2f33, roughness: .03, metalness: 0, transparent: true, opacity: .9, ior: 1.33, specularIntensity: 1,
    normalMap: waterN, normalScale: new THREE.Vector2(.35, .35), envMapIntensity: 1 });
  mesh(new THREE.CircleGeometry(1.87, 64), water, FX, .5, FZ).rotation.x = -Math.PI / 2;
  mesh(new THREE.CircleGeometry(.54, 32), water, FX, 1.47, FZ).rotation.x = -Math.PI / 2;
  // the curtain of water spilling over the top bowl's lip, the foam where it lands, and a small bubbling jet in the middle
  const fallM = new THREE.MeshStandardMaterial({ color: 0xe8f3f6, roughness: .15, transparent: true, alphaMap: streak, opacity: .75, side: THREE.DoubleSide, depthWrite: false });
  mesh(new THREE.CylinderGeometry(.6, .74, .95, 64, 1, true), fallM, FX, .985, FZ);
  const foamM = new THREE.MeshStandardMaterial({ color: 0xf4f8f8, roughness: .8, transparent: true, alphaMap: foam, opacity: .7, depthWrite: false });
  const foamRing = mesh(new THREE.RingGeometry(.56, 1.02, 64, 1), foamM, FX, .505, FZ); foamRing.rotation.x = -Math.PI / 2;
  const jetM = new THREE.MeshStandardMaterial({ color: 0xf0f7f8, roughness: .1, transparent: true, alphaMap: streak.clone(), opacity: .8, depthWrite: false });
  jetM.alphaMap.repeat.set(2, 1); jetM.alphaMap.needsUpdate = true;
  const jet = mesh(new THREE.CylinderGeometry(.03, .05, .34, 16, 1, true), jetM, FX, 1.64, FZ);
  const crown = mesh(new THREE.SphereGeometry(.12, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), fallM, FX, 1.47, FZ);
  const topFoam = mesh(new THREE.RingGeometry(.03, .26, 32), foamM, FX, 1.475, FZ); topFoam.rotation.x = -Math.PI / 2;
  mall.colliders.push(new THREE.Box3(new THREE.Vector3(FX - 2.2, 0, FZ - 2.2), new THREE.Vector3(FX + 2.2, 1.6, FZ + 2.2)));

  /* ---------- raised lawn beds ---------- */
  const lawn = pbr('leafy_grass', 2, 2, 0x4f6b35);
  [[41.5, 3.6], [41.5, 22.4]].forEach(([x, z]) => {
    solid(sbox(6, .45, 3.6, stone, x, .225, z, 1.7));
    plane(5.7, 3.3, lawn, x, .452, z, 0, -Math.PI / 2);
  });

  /* ---------- benches: concrete blocks with a hardwood seat ---------- */
  const seat = pbr('okoume_veneer', 1, .3, 0x8a5a36, 0xb07a50, base + 'assets/textures/');
  const conc = std(0xb9b4ab, .9);
  function bench(x, z, ry) {
    const b = new THREE.Group(); b.position.set(x, 0, z); b.rotation.y = ry; yard.add(b);
    [-.8, .8].forEach(bx => box(.3, .42, .5, conc, bx, .21, 0, b));
    for (let i = 0; i < 4; i++) box(2.1, .05, .11, seat, 0, .445, -.18 + i * .12, b);
    solid(b);
  }
  bench(FX + 3.6, FZ, Math.PI / 2); bench(FX - 3.6, FZ, -Math.PI / 2);
  bench(X0 + 4.5, Z0 + WT + .45, 0); bench(X0 + 4.5, Z1 - WT - .45, Math.PI);

  /* ---------- street lamps (Poly Haven model), lit when the sky darkens ---------- */
  const lampSpots = [[CAN_X + 1.4, 4.4], [CAN_X + 1.4, Z1 - 5.4], [X1 - 2.6, 8.6], [X1 - 2.6, 17.4]];
  const glow = new THREE.MeshStandardMaterial({ color: 0xfff1d6, emissive: 0xffd49a, emissiveIntensity: .1, transparent: true, opacity: .85 });
  lampSpots.forEach(([x, z]) => mall.colliders.push(new THREE.Box3(new THREE.Vector3(x - .25, 0, z - .25), new THREE.Vector3(x + .25, 4, z + .25))));
  const LAMP_H = 4.1;
  later.push(() => new GLTFLoader(mgr).load(A + 'street_lamp_01/street_lamp_01.gltf', g => {
    const src = g.scene, bb = new THREE.Box3().setFromObject(src), k = LAMP_H / (bb.max.y - bb.min.y);
    src.traverse(o => { if (o.isMesh && !lit.some(l => l[0] === o.material)) lit.push([o.material, o.material.color.clone()]); });
    lampSpots.forEach(([x, z]) => {
      const l = src.clone(); l.scale.setScalar(k);
      l.position.set(x - (bb.min.x + bb.max.x) / 2 * k, -bb.min.y * k, z - (bb.min.z + bb.max.z) / 2 * k); yard.add(l);
      mesh(new THREE.SphereGeometry(.1, 16, 12), glow, x, LAMP_H * .87, z);
    });
    envNow = null;                                   // give the lamps the sky's reflections too
  }));

  /* ---------- puddles that fill up in the rain: one real mirror under the whole yard, shown only where the puddle mask is ----------
     (a Reflector renders the scene mirrored in the ground; it runs only while puddles are out and you are near enough to see them) */
  const PW = X1 - X0, PD = Z1 - Z0, MW = 512, MH = Math.round(512 * PD / PW);
  const PUDDLES = [[35.2, 7.4, 2.6, 1.5, .3], [36.6, 19.2, 1.9, 1.1, 1.2], [43.0, 13.4, 2.3, 1.3, 2.2], [34.4, 12.0, 1.6, .9, .7], [41.4, 9.4, 1.5, 1.0, 2.8], [33.4, 23.4, 2.1, 1.2, 1.9], [43.6, 1.6, 1.4, .8, .4]];
  const mask = tex(MW, MH, (g, w, h) => {
    const im = g.createImageData(w, h);
    const shapes = PUDDLES.map(([x, z, a, b, r]) => [(x - X0) / PW * w, (z - Z0) / PD * h, a / PW * w, b / PD * h, r, [Math.random() * 6, Math.random() * 6, Math.random() * 6]]);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      let v = 0;
      for (const [cx, cy, ra, rb, rot, ph] of shapes) {
        const dx = x - cx, dy = y - cy, c = Math.cos(rot), s = Math.sin(rot), u = (dx * c + dy * s) / ra, q = (-dx * s + dy * c) / rb;
        const d = Math.hypot(u, q); if (d > 1.3) continue;
        const an = Math.atan2(q, u), rr = .8 + .1 * Math.sin(an * 2 + ph[0]) + .07 * Math.sin(an * 3 + ph[1]) + .05 * Math.sin(an * 5 + ph[2]);
        v = Math.max(v, Math.min(1, Math.max(0, (rr - d) / .3)));
      }
      const i = (y * w + x) * 4; im.data[i] = im.data[i + 1] = im.data[i + 2] = v * 255; im.data[i + 3] = 255;
    }
    g.putImageData(im, 0, 0);
  });
  mask.wrapS = mask.wrapT = THREE.ClampToEdgeWrapping; mask.anisotropy = 1;
  const pudU = { tMask: { value: mask }, tRipple: { value: rippleN }, uAmt: { value: 0 }, uRip: { value: 0 }, uRipOff: { value: new THREE.Vector2() } };
  const puddles = new Reflector(new THREE.PlaneGeometry(PW, PD), {
    textureWidth: 512, textureHeight: Math.round(512 * PD / PW), clipBias: .003, color: 0xffffff,
    shader: {
      name: 'PuddleShader',
      uniforms: { color: { value: null }, tDiffuse: { value: null }, textureMatrix: { value: null }, ...pudU },
      vertexShader: `uniform mat4 textureMatrix; varying vec4 vUv; varying vec2 vUv2;
        #include <common>
        #include <logdepthbuf_pars_vertex>
        void main(){ vUv = textureMatrix * vec4(position, 1.); vUv2 = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
          #include <logdepthbuf_vertex>
        }`,
      fragmentShader: `uniform vec3 color; uniform sampler2D tDiffuse, tMask, tRipple; uniform float uAmt, uRip; uniform vec2 uRipOff; varying vec4 vUv; varying vec2 vUv2;
        #include <logdepthbuf_pars_fragment>
        void main(){
          #include <logdepthbuf_fragment>
          float m = texture2D(tMask, vUv2).r * uAmt; if (m < .01) discard;
          vec2 n = (texture2D(tRipple, vUv2 * vec2(${(PW / 1.2).toFixed(1)}, ${(PD / 1.2).toFixed(1)}) + uRipOff).rg - .5) * uRip;
          vec4 uv = vUv; uv.xy += n * uv.w * .05;
          vec3 refl = texture2DProj(tDiffuse, uv).rgb;
          float core = smoothstep(.0, .7, m);                    // thin water at the edge shows the wet stone, the middle is a mirror
          vec3 c = mix(vec3(.05, .05, .052), refl * vec3(.62, .62, .6), .55 + .4 * core);
          gl_FragColor = vec4(c, m);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    },
  });
  Object.assign(puddles.material.uniforms, pudU);
  puddles.material.transparent = true; puddles.material.depthWrite = false;
  puddles.rotation.x = -Math.PI / 2; puddles.position.set(XC, .006, ZC); puddles.renderOrder = 1; puddles.visible = false; yard.add(puddles);

  /* ---------- weather board by the doors ---------- */
  const boardC = document.createElement('canvas'); boardC.width = 512; boardC.height = 320;
  const boardT = new THREE.CanvasTexture(boardC); boardT.colorSpace = THREE.SRGBColorSpace;
  {
    const g = new THREE.Group(); g.position.set(CAN_X + .6, 0, E.z - 5.4); g.rotation.y = -.36; yard.add(g);
    box(1.3, 2.05, .14, metal, 0, 1.02, 0, g);
    mesh(new THREE.PlaneGeometry(1.16, .72), new THREE.MeshBasicMaterial({ map: boardT, toneMapped: false }), 0, 1.55, .071, g);
    solid(g);
  }
  let boardKey = '';
  function drawBoard(key, temp) {
    const id = key + temp; if (id === boardKey) return; boardKey = id;
    const g = boardC.getContext('2d'), w = boardC.width, h = boardC.height;
    g.fillStyle = '#10151c'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#e8b400'; g.fillRect(0, 0, w, 56);
    g.font = '800 30px system-ui, -apple-system, Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.direction = 'rtl';
    g.fillStyle = '#111'; g.fillText('מזג האוויר בחצר', w / 2, 29);
    g.font = '110px system-ui, "Apple Color Emoji", "Segoe UI Emoji", sans-serif'; g.fillText(ICON[key], 120, 180);
    g.fillStyle = '#fff'; g.font = '800 92px system-ui, -apple-system, Arial, sans-serif'; g.fillText(`${temp}°`, 340, 150);
    g.font = '700 40px system-ui, -apple-system, Arial, sans-serif'; g.fillText(NAME[key], 340, 240);
    boardT.needsUpdate = true;
  }

  /* ---------- rain and dust ---------- */
  const RN = 3600, RX0 = X0 + .1, RX1 = X1, RZ0 = Z0, RZ1 = Z1, RY = 12;
  const rain = new Float32Array(RN * 6), rv = Float32Array.from({ length: RN }, () => 9 + Math.random() * 4);
  const dropAt = (i, top) => {
    const x = RX0 + Math.random() * (RX1 - RX0), z = RZ0 + Math.random() * (RZ1 - RZ0), y = top ? RY + Math.random() * 2 : Math.random() * RY;
    rain.set([x, y, z, x, y + .3, z], i * 6);
  };
  for (let i = 0; i < RN; i++) dropAt(i, false);
  const rainGeo = new THREE.BufferGeometry(); rainGeo.setAttribute('position', new THREE.BufferAttribute(rain, 3)); rainGeo.setDrawRange(0, 0);
  const rainLines = new THREE.LineSegments(rainGeo, new THREE.LineBasicMaterial({ color: 0xc8d2dc, transparent: true, opacity: .28, depthWrite: false }));
  rainLines.frustumCulled = false; scene.add(rainLines);
  const DN = 500, dust = new Float32Array(DN * 3);
  for (let i = 0; i < DN; i++) dust.set([RX0 + Math.random() * (RX1 - RX0), Math.random() * 5, RZ0 + Math.random() * (RZ1 - RZ0)], i * 3);
  const dustGeo = new THREE.BufferGeometry(); dustGeo.setAttribute('position', new THREE.BufferAttribute(dust, 3));
  const dustM = new THREE.PointsMaterial({ color: 0xc7a777, size: .03, transparent: true, opacity: 0, depthWrite: false });
  const dustPts = new THREE.Points(dustGeo, dustM); dustPts.frustumCulled = false; scene.add(dustPts);

  /* ---------- walking: the doorway (when open) and the yard ---------- */
  mall.extraWalk.push((x, z, R) => {
    if (Math.abs(z - E.z) <= E.leafW - R && x > E.x - R - .1 && x < X0 + R + .1) return doorOpen > .85;
    return x >= X0 + R && x <= X1 - WT - R && z >= Z0 + WT + R && z <= Z1 - WT - R;
  });

  /* ---------- sound: rain, wind, the fountain and thunder, made on the fly (starts with the first key press or click) ---------- */
  let ac = null, rainG, windG, fountG, noise;
  function audio() {
    if (ac) { if (ac.state === 'suspended') ac.resume(); return; }
    try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return; }
    noise = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate);
    const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const loop = (type, f, q) => {
      const s = ac.createBufferSource(); s.buffer = noise; s.loop = true;
      const fl = ac.createBiquadFilter(); fl.type = type; fl.frequency.value = f; fl.Q.value = q;
      const g = ac.createGain(); g.gain.value = 0; s.connect(fl).connect(g).connect(ac.destination); s.start(); return g;
    };
    rainG = loop('bandpass', 1400, .5); windG = loop('lowpass', 380, .8); fountG = loop('bandpass', 2600, .9);
  }
  addEventListener('keydown', audio, true); addEventListener('pointerdown', audio, true);
  function thunder(vol) {
    if (!ac || vol < .01) return;
    const s = ac.createBufferSource(); s.buffer = noise;
    const fl = ac.createBiquadFilter(); fl.type = 'lowpass'; fl.frequency.value = 140 + Math.random() * 120;
    const g = ac.createGain(), t = ac.currentTime;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .08); g.gain.exponentialRampToValueAtTime(.001, t + 2.8 + Math.random());
    s.connect(fl).connect(g).connect(ac.destination); s.start(t); s.stop(t + 4.2);
  }

  // start the courtyard's own downloads once the page has had its first frames
  setTimeout(() => later.forEach(f => f()), 1200);

  /* ---------- the weather ---------- */
  const P = new Float32Array(12), tint = new THREE.Color();
  function weather(now) {
    let t = ((now / 1000) % TOTAL + TOTAL) % TOTAL, i = 0;
    while (t >= SEQ[i][1]) { t -= SEQ[i][1]; i++; }
    const cur = SEQ[i][0], prev = SEQ[(i + SEQ.length - 1) % SEQ.length][0];
    const k = Math.min(1, t / BLEND), e = k * k * (3 - 2 * k), a = LOOK[prev], b = LOOK[cur];
    for (let j = 0; j < 12; j++) P[j] = a[j] + (b[j] - a[j]) * e;
    return { key: e > .5 ? cur : prev, temp: Math.round(P[8]) };
  }
  let envNow = null, rippleT = 0;
  let wet = -1, flash = 0, nextBolt = 3, boltQ = [], T = 0, wasOut = false, lastKey = '';
  const dbg = { offset: 0 };
  window.__yard = { jump: key => { const now = Date.now() / 1000 % TOTAL; let s = 0; for (const [k, d] of SEQ) { if (k === key) { dbg.offset = (s + BLEND + 1 - now) * 1000; wet = -1; return; } s += d; } } };

  function update(dt, pos) {
    T += dt;
    const { key, temp } = weather(Date.now() + dbg.offset);
    const [over, skyL, light, rainA, wind, wetT, haze, bowA] = P;
    drawBoard(key, temp);
    if (wet < 0) wet = wetT; else wet += (wetT - wet) * Math.min(1, dt * (wetT > wet ? .25 : .04));
    if (rainA > .85 && wind > .9) { if ((nextBolt -= dt) <= 0) { nextBolt = 5 + Math.random() * 9; flash = 1; boltQ.push(.7 + Math.random() * 2.2); } }
    flash = Math.max(0, flash - dt * 4.5);
    const fl = flash > 0 ? flash * (Math.sin(T * 60) > -.3 ? 1 : .3) : 0;
    // how much of the courtyard is heard: all of it outside; inside only through open doors, fading with distance; nothing with them shut
    const heard = pos.x > X0 ? 1 : doorOpen * .45 * Math.max(0, 1 - (E.x - pos.x) / 8);
    boltQ = boltQ.map(d => d - dt).filter(d => d > 0 || (thunder(.55 * heard), false));
    // sky
    tint.setRGB(P[9], P[10], P[11]);
    skyU.uMix.value = over; skyU.uLight.value = skyL + fl * .4; skyU.uTint.value.copy(tint); skyU.uHaze.value = haze; skyU.uFlash.value = fl;
    if (!(scene.background && scene.background.isColor)) scene.background = new THREE.Color();
    scene.background.setRGB(.7 * skyL * P[9], .76 * skyL * P[10], .82 * skyL * P[11]);
    bowU.uA.value = bowA * (1 - over); bow.visible = bowU.uA.value > .01;
    // daylight on everything outside
    tint.multiplyScalar(light + fl * .45);
    for (const [m, b] of lit) m.color.copy(b).multiply(tint);
    pave.roughness = 1 - wet * .72; pave.color.multiplyScalar(1 - wet * .32);
    stone.color.multiplyScalar(1 - wet * .12);
    const pud = Math.max(0, wet - .35) / .65;
    pudU.uAmt.value = pud * .95; pudU.uRip.value = rainA; pudU.uRipOff.value.copy(rippleN.offset);
    puddles.visible = pud > .02 && pos.x > E.x - 6;
    glow.emissiveIntensity = .1 + Math.max(0, Math.min(1, (1 - light) * 2.4)) * 3;
    // reflections: everything outside mirrors the sky it is under (the clear one or the overcast one)
    const env = skyU.uHave.value ? (over > .5 ? skyU.uOver.value : skyU.uClear.value) : null;
    if (env && env !== envNow) {
      envNow = env;
      for (const m of [...lit.map(l => l[0]), water, fallM, jetM]) { if (!m.envMap) m.needsUpdate = true; m.envMap = env; m.envMapRotation.set(0, -skyU.uRot.value, 0); }
    }
    const envI = skyL * (1 - fl * .3);
    for (const [m] of lit) m.envMapIntensity = envI * .6;
    pave.envMapIntensity = envI * (.25 + wet * 1.1); stone.envMapIntensity = envI * (.3 + wet * .4);
    water.envMapIntensity = envI * 1.2;
    // the water: wind ripples, raindrop rings while it rains, the curtain and the jet running
    waterN.offset.set(T * .03, T * .021);
    if ((rippleT -= dt) <= 0) { rippleT = .07; rippleN.offset.set(Math.random(), Math.random()); }
    water.normalMap = rainA > .12 ? rippleN : waterN; water.normalScale.setScalar(rainA > .12 ? .12 + rainA * .2 : .2 + wind * .3);
    streak.offset.y = (streak.offset.y + dt * 1.25) % 1; jetM.alphaMap.offset.y = (jetM.alphaMap.offset.y - dt * 1.8) % 1;
    foamRing.rotation.z += dt * .25; foamM.opacity = .8 + Math.sin(T * 9) * .1;
    jet.scale.y = 1 + Math.sin(T * 13) * .08 + Math.sin(T * 5.3) * .06; jet.position.y = 1.47 + .17 * jet.scale.y;
    crown.scale.set(1 + Math.sin(T * 11) * .1, .6 + Math.sin(T * 13) * .15, 1 + Math.cos(T * 9) * .1);
    // rain
    const n = Math.floor(RN * rainA);
    if (n > 0) {
      const sx = wind * 2.6;
      for (let i = 0; i < n; i++) {
        const o = i * 6;
        rain[o + 1] -= rv[i] * dt; rain[o] += sx * dt;
        const x = rain[o], y = rain[o + 1], z = rain[o + 2];
        if (y < 0 || (x < CAN_X && Math.abs(z - E.z) < 4.2 && y < 3.6) || x > RX1) dropAt(i, true);
        else { rain[o + 3] = x + sx * .03; rain[o + 4] = y + .32; }
      }
      rainGeo.attributes.position.needsUpdate = true;
    }
    rainGeo.setDrawRange(0, n * 2); rainLines.visible = n > 0;
    // hamsin dust
    dustM.opacity = haze * .4 * (1 - rainA); dustPts.visible = dustM.opacity > .01;
    if (dustPts.visible) {
      for (let i = 0; i < DN; i++) { const o = i * 3; dust[o + 2] += (1 + wind * 2) * dt; dust[o + 1] += Math.sin(T + i) * .06 * dt; if (dust[o + 2] > RZ1) dust[o + 2] = RZ0; }
      dustGeo.attributes.position.needsUpdate = true;
    }
    // sound
    if (ac) {
      const tc = ac.currentTime, nearF = Math.max(0, 1 - Math.hypot(pos.x - FX, pos.z - FZ) / 9);
      rainG.gain.setTargetAtTime(rainA * .32 * heard, tc, .3);
      windG.gain.setTargetAtTime(Math.max(0, wind - .2) * .2 * heard, tc, .4);
      fountG.gain.setTargetAtTime(nearF * .05 * heard, tc, .3);
    }
    // the doors: open when someone comes near, on either side
    const near = Math.abs(pos.z - E.z) < 2.8 && pos.x > E.x - 2.8 && pos.x < X0 + 2.8;
    doorOpen = near ? Math.min(1, doorOpen + dt / .55) : Math.max(0, doorOpen - dt / .9);
    const e = doorOpen * doorOpen * (3 - 2 * doorOpen);
    leaves[0].position.z = E.z - E.leafW / 2 - e * (E.leafW - .06);
    leaves[1].position.z = E.z + E.leafW / 2 + e * (E.leafW - .06);
    const out = pos.x > X0 + .5;
    if (out && !wasOut) mall.toast(`החצר · ${NAME[key]} · ${temp}°`, 3);
    else if (out && key !== lastKey && lastKey) mall.toast(`מזג האוויר משתנה: ${NAME[key]}`, 3);
    wasOut = out; lastKey = key;
  }
  return { update };
}
