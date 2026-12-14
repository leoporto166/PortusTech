import * as THREE from 'three';
import { QUAY_TOP, CH, CRANE_X } from '../constants.js';

export function createYard(scene, box, { COLORS, Inst }, R) {
  /* Pátio, galpões e fundo (sem postes nem lâmpadas) */
  var yard = new Inst();
  var blockMi = 0;
  for (var zr=-22; zr>=-46; zr-=3.4){
    for (var xi=0; xi<=75; xi++){
      var x = -120 + xi*3.2;
      if (xi % 7 === 6) continue;
      if (R() < 0.2) continue;
      if (zr > -26 && (Math.abs(x-CRANE_X) < 8 || Math.abs(x+50) < 8 || Math.abs(x-44) < 8)) continue;
      if (xi % 7 === 0) blockMi = Math.floor(R()*COLORS.length);
      var mi = R() < 0.7 ? blockMi : Math.floor(R()*COLORS.length);
      var h = 1 + Math.floor(R()*4);
      for (var k=0;k<h;k++) yard.add(mi, x + (R()-0.5)*0.12, QUAY_TOP + k*CH + CH/2, zr);
    }
  }
  yard.flush(scene);
  var shedMat = new THREE.MeshStandardMaterial({ color:0x4f605c, roughness:0.8, metalness:0.2 });
  var roofMat = new THREE.MeshStandardMaterial({ color:0x4a5a56, roughness:0.7, metalness:0.3 });
  [[-132,-50],[132,-50]].forEach(function(p){
    box(52, 7, 16, shedMat, p[0], QUAY_TOP+3.5, p[1]);
    box(53, 0.7, 17, roofMat, p[0], QUAY_TOP+7.2, p[1]);
  });
}
