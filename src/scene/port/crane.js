import * as THREE from 'three';
import { QUAY_TOP, CRANE_X } from '../constants.js';

export function createCranes(scene, box, { container }) {
  /* Guindaste de cais */
  var matCrane = new THREE.MeshStandardMaterial({ color:0xdcebe3, roughness:0.5, metalness:0.35 });
  var matTrim  = new THREE.MeshStandardMaterial({ color:0x006B3F, roughness:0.55, metalness:0.3 });
  var matDark  = new THREE.MeshStandardMaterial({ color:0x24383a, roughness:0.6, metalness:0.5 });

  var matSteel = new THREE.MeshStandardMaterial({ color:0x9aa7a3, roughness:0.45, metalness:0.65 });
  var matVent  = new THREE.MeshStandardMaterial({ color:0x2b3836, roughness:0.7, metalness:0.4 });
  var matGlass = new THREE.MeshStandardMaterial({ color:0x0c2a30, roughness:0.15, metalness:0.8 });
  /* Casa de máquinas do guindaste: caixa de aço com venezianas, cabine e escada */
  function machineHouse(g){
    var hy = 20.1, hz = -17;
    box(3.4, 2.2, 4.6, matSteel, 0, hy, hz, g);
    box(3.6, 0.25, 4.8, matDark, 0, hy+1.2, hz, g);
    box(3.6, 0.3, 4.8, matDark, 0, hy-1.15, hz, g);
    [-1,1].forEach(function(sd){
      for (var i=0;i<6;i++) box(0.06, 0.9, 0.22, matVent, sd*1.72, hy-0.1, hz-1.7+i*0.45, g);
      for (var k=0;k<3;k++) box(0.05, 0.08, 4.2, matDark, sd*1.72, hy+0.55-k*0.16, hz, g);
    });
    box(1.5, 1.1, 1.4, matSteel, 0, hy+1.9, hz+1.2, g);
    box(1.52, 0.55, 1.1, matGlass, 0, hy+1.95, hz+1.72, g);
    box(0.8, 0.5, 0.8, matDark, 0.9, hy+1.45, hz-1.4, g);
    var ex = new THREE.Mesh(new THREE.CylinderGeometry(0.18,0.22,1.1,10), matVent); ex.position.set(-0.9, hy+1.75, hz-1.4); g.add(ex);
  }

  function makeCrane(cx, animated){
    var g = new THREE.Group(); g.position.x = cx; scene.add(g);
    [-4.5, 4.5].forEach(function(x){
      [-9, -15].forEach(function(z){ box(0.8, 16.8, 0.8, matCrane, x, QUAY_TOP+8.4, z, g); });
      box(1.1, 1.1, 33, matCrane, x, 18.6, -3, g);
      box(0.5, 0.5, 6.4, matCrane, x, 6.5, -12, g);
      box(0.9, 0.35, 33, matTrim, x, 17.9, -3, g);
    });
    [-9,-15].forEach(function(z){ box(10, 0.9, 0.9, matCrane, 0, 18.6, z, g); box(9.2, 0.5, 0.5, matCrane, 0, 6.5, z, g); });
    machineHouse(g);
    box(6.0, 0.4, 0.4, matDark, 0, 10, -9, g);
    var out = { group:g };
    if (animated){
      var tg = new THREE.Group(); tg.position.set(0,0,-12); g.add(tg);
      box(3.0, 0.5, 2.5, matSteel, 0, 17.55, 0, tg);
      box(2.5, 0.22, 2.1, matDark, 0, 17.2, 0, tg);
      [-1.1,1.1].forEach(function(px){ box(0.16, 0.9, 2.3, matSteel, px, 17.35, 0, tg); });
      box(1.5, 1.0, 1.3, matDark, 0, 16.6, 0, tg);
      [-0.5,0.5].forEach(function(px){ var sh = new THREE.Mesh(new THREE.CylinderGeometry(0.28,0.28,0.2,16), matSteel); sh.rotation.x = Math.PI/2; sh.position.set(px, 16.95, 0); tg.add(sh); });
      var hoist = new THREE.Group(); tg.add(hoist);
      box(3.4, 0.26, 1.5, matDark, 0, 0, 0, hoist);
      var carried = container(4); carried.position.set(0, -0.77, 0); hoist.add(carried); carried.visible = false;
      var cg = new THREE.CylinderGeometry(0.04, 0.04, 1, 6); cg.translate(0,-0.5,0);
      var cmat = new THREE.MeshStandardMaterial({ color:0x111d1c, roughness:0.7 });
      var cables = [];
      [[-1.5,-0.6],[1.5,-0.6],[-1.5,0.6],[1.5,0.6]].forEach(function(p){
        var c = new THREE.Mesh(cg, cmat); c.position.set(p[0], 0, p[1]); tg.add(c); cables.push(c);
      });
      out.trolley = tg; out.hoist = hoist; out.carried = carried; out.cables = cables;
    }
    return out;
  }
  var main = makeCrane(CRANE_X, true);
  makeCrane(-50, false);
  makeCrane(44, false);

  return { main, matDark };
}
