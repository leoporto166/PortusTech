import * as THREE from 'three';

export function createLights(scene) {
  /* Luzes (só luz de cena, sem lâmpadas visíveis) */
  scene.add(new THREE.HemisphereLight(0x8fd3e0, 0x04241A, 0.95));
  var key = new THREE.DirectionalLight(0xdff5ea, 1.0);
  key.position.set(26, 38, 46);
  key.castShadow = true;
  var ms = window.innerWidth < 1100 ? 1024 : 2048; key.shadow.mapSize.set(ms, ms);
  var sc = key.shadow.camera; sc.left=-80; sc.right=80; sc.top=50; sc.bottom=-50; sc.near=1; sc.far=220;
  key.shadow.bias = -0.0004;
  scene.add(key);
  var rim = new THREE.DirectionalLight(0x3DB4E0, 0.55);
  rim.position.set(-45, 16, -30);
  scene.add(rim);

  return { key };
}
