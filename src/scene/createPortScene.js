import * as THREE from 'three';
import { rnd } from './utils/math.js';
import { createBox } from './utils/geometry.js';
import { createSky } from './environment/sky.js';
import { createLights } from './environment/lights.js';
import { createWater } from './environment/water.js';
import { createCity } from './environment/city.js';
import { createCelestial } from './environment/celestial.js';
import { createContainerKit } from './port/containers.js';
import { createQuay } from './port/quay.js';
import { createCranes } from './port/crane.js';
import { createTrucks } from './port/trucks.js';
import { createYard } from './port/yard.js';
import { createShip } from './port/ship.js';
import { createCameraRig } from './animation/camera.js';
import { createSchedule } from './animation/schedule.js';
import { loadModels } from './loadModels.js';
import { createTitle } from './environment/title.js';

/** Monta a cena 3D do porto no canvas. Devolve { setScrollProgress, dispose }. */
export function createPortScene({ canvas, hero }) {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, failIfMajorPerformanceCaveat: true }); }
  catch (e) { return null; }
  /* No celular, menos resolução: gasta menos memória de vídeo e o navegador derruba menos a cena */
  const DPR = Math.min(window.devicePixelRatio || 1, window.innerWidth < 700 ? 1.5 : 2);
  renderer.setPixelRatio(DPR);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.shadowMap.autoUpdate = false; // as sombras são atualizadas quadro sim, quadro não
  renderer.shadowMap.needsUpdate = true;
  let quadro = 0;

  const scene = new THREE.Scene();
  const HORIZON = new THREE.Color('#2a7f80');
  scene.fog = new THREE.Fog(HORIZON, 150, 780);
  const box = createBox(scene);
  const R = rnd(42);

  /* A ordem abaixo importa: as peças compartilham o mesmo gerador aleatório. */
  createSky(scene, HORIZON);
  const { key } = createLights(scene);
  const water = createWater(scene, { hero, DPR, key });
  const kit = createContainerKit(R);
  createQuay(scene, box);
  const { main, matDark } = createCranes(scene, box, kit);
  const trucks = createTrucks(scene, box, kit);
  createYard(scene, box, kit, R);
  const { trees, treeXs, citySlots, layoutTorres } = createCity(scene, box);
  const camera = new THREE.PerspectiveCamera(30, 1, 1, 1300);
  const { moon, clouds, placeMoon, driftClouds } = createCelestial(scene, camera);
  const { ship, workStack, workMat } = createShip(scene, box, kit, matDark);
  scene.add(camera);

  const { layout, placeCamera } = createCameraRig({ renderer, camera, hero, placeMoon });
  const title = createTitle(camera, (letras) => layoutTorres(camera, letras));
  const relayout = () => { layout(); title.layout(); };
  relayout();
  let resizeObserver = null;
  if (window.ResizeObserver) { resizeObserver = new ResizeObserver(relayout); resizeObserver.observe(hero); }
  else window.addEventListener('resize', relayout);

  const update = createSchedule({ COLORS: kit.COLORS, CMATS: kit.CMATS, main, trucks, ship, workStack, workMat });
  const modelos = loadModels({ scene, kit, moon, clouds, trees, treeXs, citySlots, trucks, ship, workStack });

  /* Loop: só anima quando a capa está visível e a aba está ativa */
  let T = 14, running = true, last = performance.now(), raf = 0;
  /* Resolução adaptável: se o aparelho não mantém ~40 quadros por segundo, a cena é desenhada
     com menos pixels, em passos, até no mínimo 1x. */
  let ratio = DPR, amostras = 0, soma = 0;
  function ajustarResolucao(ms) {
    if (ratio <= 1 || reduce || ms > 250) return;
    if (document.getElementById('carregando')?.dataset.aberto === 'nao') return;
    soma += ms;
    if (++amostras < 45) return;
    if (soma / amostras > 25) { ratio = Math.max(1, ratio - 0.25); renderer.setPixelRatio(ratio); layout(); }
    amostras = 0; soma = 0;
  }
  function frame(now) {
    raf = requestAnimationFrame(frame);
    const ms = now - last;
    const dt = Math.max(0, Math.min(ms / 1000, 0.1)); last = now;
    if (!running) return;
    ajustarResolucao(ms);
    if (!reduce) {
      T += dt;
      update(T);
      driftClouds(dt);
      if (water.material && water.material.uniforms && water.material.uniforms.time) water.material.uniforms.time.value += dt * 0.35;
      placeCamera();
    }
    title.tick(dt, reduce);
    if (++quadro % 2) renderer.shadowMap.needsUpdate = true;
    renderer.render(scene, camera);
  }
  update(T);
  if (reduce) { water.userData.forcar = true; renderer.render(scene, camera); }
  hero.classList.add('com-cena');
  raf = requestAnimationFrame(frame);

  let intersection = null;
  if ('IntersectionObserver' in window) {
    intersection = new IntersectionObserver((en) => { running = en[0].isIntersecting && !document.hidden; });
    intersection.observe(hero);
  }
  const onVisibility = () => { running = !document.hidden; };
  document.addEventListener('visibilitychange', onVisibility);

  /* Resolve quando modelos, texturas e fonte chegaram e a cena completa já foi desenhada uma vez
     (o primeiro desenho compila os shaders e é o que mais trava). */
  const pronto = Promise.all([modelos, title.pronto]).then(() => new Promise((ok) => {
    renderer.shadowMap.needsUpdate = true; water.userData.forcar = true;
    renderer.render(scene, camera);
    requestAnimationFrame(() => requestAnimationFrame(ok));
  }));

  return {
    pronto,
    /** 0 = topo da página; 1 = capa já rolada (câmera recuada). */
    setScrollProgress(progress) {
      camera.userData.recuo = progress * 55;
      title.setRecuo(progress);
      placeCamera();
    },
    dispose() {
      cancelAnimationFrame(raf);
      if (resizeObserver) resizeObserver.disconnect(); else window.removeEventListener('resize', relayout);
      title.dispose();
      if (intersection) intersection.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      renderer.dispose();
    },
  };
}
