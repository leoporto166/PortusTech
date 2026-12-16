import * as THREE from 'three';
import { CRANE_X } from '../constants.js';

export function createCameraRig({ renderer, camera, hero, placeMoon }) {
  /* Câmera */
  var baseX = 0;
  function layout(){
    var w = hero.clientWidth, h = hero.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w/h; camera.updateProjectionMatrix();
    placeMoon(w, h, camera.aspect);
    var wide = camera.aspect > 1.1;
    var dist = wide ? 88 : 150;
    var visW = 2*dist*Math.tan(THREE.MathUtils.degToRad(camera.fov/2))*camera.aspect;
    baseX = wide ? (CRANE_X - visW*0.17) : -13;
    camera.userData.dist = dist;
    camera.userData.camY = wide ? 21 : 30;
    // Em celular e tablet os textos ficam em cima, então a cena desce e sobra mais céu.
    var compacto = window.innerWidth < 1100;
    camera.userData.lookY = wide ? (compacto ? 24 : 13) : (compacto ? 22 : 9);
    placeCamera();
  }
  function placeCamera(){
    camera.position.set(baseX, camera.userData.camY, camera.userData.dist - 4 + (camera.userData.recuo || 0));
    camera.lookAt(baseX, camera.userData.lookY, -4);
  }

  return { layout, placeCamera };
}
