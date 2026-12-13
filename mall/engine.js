/* A light walking engine for mall pages that need no store machinery (the lobby, shops still being built).
   Renderer, light and controls match SHAMZE STORE's page, so the lobby looks the same from every page.
   Usage: startPage({ here: 'books', spawn: { x, z, yaw }, build(scene, mall, ctx) { ...this page's own content... }, frame(dt, ctx) { ... } })
   ctx = { camera, renderer, keys, playing }. frame (optional) runs every frame before the doors update and may return
   mall.update's options, e.g. { lock: true, lockMsg } to keep the doors shut while something is in your hand. */
import * as THREE from 'three';
import { PointerLockControls } from 'three/addons/controls/PointerLockControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { GTAOPass } from 'three/addons/postprocessing/GTAOPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { RGBELoader } from 'three/addons/loaders/RGBELoader.js';
import { createMall, shamzeProxy } from './lobby.js';

export const BASE = new URL('./', import.meta.url).href;   // the /mall/ folder: assets live under it

export function startPage({ here, spawn, build, frame }) {
  const EYE = 1.65, R = 0.3;
  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
  renderer.setSize(innerWidth, innerHeight);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.95;
  document.body.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0xdfe6ec);
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.4;
  new RGBELoader().load(BASE + 'assets/hdri/phone_shop_1k.hdr', hdr => {
    scene.environment = pmrem.fromEquirectangular(hdr).texture; hdr.dispose();
    scene.environmentIntensity = 0.5;
  });
  scene.add(new THREE.HemisphereLight(0xfff8ee, 0x8a8278, 0.55));
  const sun = new THREE.DirectionalLight(0xfff6ea, 2.2);
  sun.position.set(3, 12, 4); sun.target.position.set(0, 0, 0); scene.add(sun, sun.target);

  const camera = new THREE.PerspectiveCamera(68, innerWidth / innerHeight, 0.03, 80);
  camera.rotation.order = 'YXZ';
  camera.position.set(spawn.x, EYE, spawn.z); camera.rotation.y = spawn.yaw || 0;

  const mall = createMall({ scene, renderer, here, base: BASE });
  if (here !== 'electronics') shamzeProxy(scene, BASE);   // SHAMZE seen through its glass (its page has the real one)
  const keys = {};
  let playing = false;
  const ctx = { camera, renderer, keys, get playing() { return playing; } };
  build && build(scene, mall, ctx);

  const rt = new THREE.WebGLRenderTarget(innerWidth, innerHeight, { samples: 4, type: THREE.HalfFloatType });
  const composer = new EffectComposer(renderer, rt);
  composer.setPixelRatio(renderer.getPixelRatio());
  composer.addPass(new RenderPass(scene, camera));
  const ao = new GTAOPass(scene, camera, innerWidth, innerHeight);
  ao.updateGtaoMaterial({ radius: .35, distanceExponent: 1.5, thickness: 1, scale: 1 });
  ao.blendIntensity = 1;
  composer.addPass(ao);
  composer.addPass(new OutputPass());
  let hq = true;

  const controls = new PointerLockControls(camera, document.body);
  const overlay = document.getElementById('overlay'), hud = document.getElementById('hud');
  const setPlaying = v => { playing = v; overlay.style.display = v ? 'none' : 'flex'; };
  const lock = () => { try { document.body.requestPointerLock()?.catch?.(() => {}); } catch (e) {} };
  overlay.onclick = () => { setPlaying(true); lock(); };
  renderer.domElement.addEventListener('click', () => { if (playing && !document.pointerLockElement) lock(); });
  controls.addEventListener('lock', () => setPlaying(true));
  controls.addEventListener('unlock', () => setPlaying(false));
  addEventListener('keydown', e => {
    keys[e.code] = true;
    if (e.code.startsWith('Arrow') || e.code === 'Space') e.preventDefault();
    if (e.code === 'Escape') setPlaying(false);
    if (e.code === 'KeyQ' && !e.repeat) { hq = !hq; ao.enabled = hq; }
  });
  addEventListener('keyup', e => { keys[e.code] = false; });
  addEventListener('resize', () => {
    camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix();
    renderer.setSize(innerWidth, innerHeight); composer.setSize(innerWidth, innerHeight);
  });
  const blocked = (x, z) => !mall.walkable(x, z, R);

  { const a = mall.arrive(camera, keys); if (a) { hq = a.hq !== false; ao.enabled = hq; setPlaying(true); } }

  const clock = new THREE.Clock(), UP = new THREE.Vector3(0, 1, 0);
  const fwd = new THREE.Vector3(), right = new THREE.Vector3(), mv = new THREE.Vector3();
  let bob = 0, fpsT = 0, fpsN = 0;
  function tick() {
    const dt = Math.min(clock.getDelta(), .05);
    mall.update(dt, camera.position, (frame && frame(dt, ctx)) || {});
    if (playing && !mall.frozen) {
      camera.getWorldDirection(fwd); fwd.y = 0; fwd.normalize();
      right.crossVectors(fwd, UP).normalize();
      mv.set(0, 0, 0);
      if (keys.KeyW || keys.ArrowUp) mv.add(fwd);
      if (keys.KeyS || keys.ArrowDown) mv.sub(fwd);
      if (keys.KeyD) mv.add(right);
      if (keys.KeyA) mv.sub(right);
      const fast = keys.ShiftLeft || keys.ShiftRight, turn = (fast ? 2.6 : 1.6) * dt;
      if (keys.ArrowLeft) camera.rotation.y += turn;
      if (keys.ArrowRight) camera.rotation.y -= turn;
      const moving = mv.lengthSq() > 0;
      if (moving) {
        mv.normalize().multiplyScalar((fast ? 3.6 : 1.8) * dt);
        const p = camera.position;
        if (!blocked(p.x + mv.x, p.z)) p.x += mv.x;
        if (!blocked(p.x, p.z + mv.z)) p.z += mv.z;
        bob += dt * (fast ? 13 : 9);
      }
      camera.position.y = EYE + (moving ? Math.sin(bob) * .025 : 0);
    }
    if (hq) composer.render(); else renderer.render(scene, camera);
    mall.afterRender(dt, camera, keys, { hq });
    fpsT += dt; fpsN++;
    if (fpsT > .5) { hud.textContent = `${Math.round(fpsN / fpsT)} FPS · גרפיקה: ${hq ? 'גבוהה' : 'רגילה'} (Q)`; fpsT = fpsN = 0; }
    requestAnimationFrame(tick);
  }
  tick();
  window.__dbg = { mall, camera, scene, keys, blocked, THREE };
  return { scene, camera, mall };
}
