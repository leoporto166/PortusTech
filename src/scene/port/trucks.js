import * as THREE from 'three';
import { QUAY_TOP, TRUCK_DECK } from '../constants.js';

export function createTrucks(scene, box, { container }) {
  /* Caminhão de pátio */
  var cabMat = new THREE.MeshStandardMaterial({ color:0x0A7EA4, roughness:0.5, metalness:0.3 });
  var trailerMat = new THREE.MeshStandardMaterial({ color:0x1f2b2a, roughness:0.7, metalness:0.4 });
  var wheelMat = new THREE.MeshStandardMaterial({ color:0x0d1514, roughness:0.9 });
  var wheelGeo = new THREE.CylinderGeometry(0.42, 0.42, 0.3, 14); wheelGeo.rotateX(Math.PI/2);
  var glassMat = new THREE.MeshStandardMaterial({ color:0x0a2b33, roughness:0.2, metalness:0.6 });
  /* Carreta porta-contêiner: vigas em I, travessas, pino-rei, pé de apoio, eixos em tandem com pneus duplos, para-lamas e para-choque */
  var steelM = new THREE.MeshStandardMaterial({ color:0x38423f, roughness:0.55, metalness:0.7 });
  var steelL = new THREE.MeshStandardMaterial({ color:0x6d7a76, roughness:0.4, metalness:0.8 });
  var rubberM = new THREE.MeshStandardMaterial({ color:0x0b0d0d, roughness:0.95 });
  var rimM = new THREE.MeshStandardMaterial({ color:0xa7b3af, roughness:0.35, metalness:0.9 });
  var tireGeo = new THREE.CylinderGeometry(0.4, 0.4, 0.2, 24); tireGeo.rotateX(Math.PI/2);
  var rimGeo = new THREE.CylinderGeometry(0.22, 0.22, 0.23, 16); rimGeo.rotateX(Math.PI/2);
  var hubGeo = new THREE.CylinderGeometry(0.08, 0.08, 0.27, 10); hubGeo.rotateX(Math.PI/2);
  var tankGeo = new THREE.CylinderGeometry(0.1, 0.1, 0.6, 12); tankGeo.rotateX(Math.PI/2);
  function chassis(g){
    var T = QUAY_TOP + 1.05;
    [-0.42, 0.42].forEach(function(z){
      box(3.9, 0.04, 0.2, steelM, -0.05, T-0.03, z, g);
      box(3.9, 0.16, 0.05, steelM, -0.05, T-0.13, z, g);
      box(3.9, 0.04, 0.2, steelM, -0.05, T-0.23, z, g);
    });
    for (var cx=-1.5; cx<=1.6; cx+=0.5) box(0.09, 0.1, 1.04, steelM, cx, T-0.18, 0, g);
    box(0.7, 0.05, 1.1, steelL, -1.7, T-0.16, 0, g);
    box(0.34, 0.08, 0.34, steelL, -1.72, T-0.2, 0, g);
    [-0.5, 0.5].forEach(function(z){
      box(0.07, 0.62, 0.07, steelL, -0.9, QUAY_TOP+0.5, z, g);
      box(0.22, 0.03, 0.22, steelM, -0.9, QUAY_TOP+0.2, z, g);
    });
    [[-1.45,-0.55],[-1.45,0.55],[1.45,-0.55],[1.45,0.55]].forEach(function(p){ box(0.16, 0.05, 0.16, steelL, p[0], T+0.01, p[1], g); });
    [1.15, 1.8].forEach(function(ax){
      var axle = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.5, 10), steelM); axle.rotation.x = Math.PI/2; axle.position.set(ax, QUAY_TOP+0.4, 0); g.add(axle);
      [-1, 1].forEach(function(sd){
        [0.62, 0.86].forEach(function(zz){
          var t = new THREE.Mesh(tireGeo, rubberM); t.position.set(ax, QUAY_TOP+0.4, sd*zz); t.castShadow = true; g.add(t);
        });
        var rim = new THREE.Mesh(rimGeo, rimM); rim.position.set(ax, QUAY_TOP+0.4, sd*0.74); g.add(rim);
        var hub = new THREE.Mesh(hubGeo, steelL); hub.position.set(ax, QUAY_TOP+0.4, sd*0.74); g.add(hub);
      });
    });
    [-1, 1].forEach(function(sd){
      box(1.15, 0.03, 0.5, steelM, 1.47, QUAY_TOP+0.88, sd*0.74, g);
      box(1.15, 0.12, 0.03, steelM, 1.47, QUAY_TOP+0.82, sd*0.98, g);
      var tk = new THREE.Mesh(tankGeo, steelL); tk.position.set(-0.25, T-0.34, sd*0.52); g.add(tk);
    });
    box(0.07, 0.1, 1.3, steelL, 2.0, QUAY_TOP+0.55, 0, g);
    box(0.07, 0.3, 0.06, steelM, 2.0, QUAY_TOP+0.72, -0.55, g);
    box(0.07, 0.3, 0.06, steelM, 2.0, QUAY_TOP+0.72, 0.55, g);
  }
  function makeTruck(){
    var g = new THREE.Group(); g.visible = false; g.rotation.y = Math.PI; scene.add(g);
    var cabG = new THREE.Group(); g.add(cabG);
    box(1.6, 1.5, 1.6, cabMat, -2.9, QUAY_TOP+1.15, 0, cabG);
    box(0.12, 0.6, 1.4, glassMat, -3.72, QUAY_TOP+1.45, 0, cabG);
    [[-2.9,0.75],[-2.9,-0.75]].forEach(function(p){
      var w = new THREE.Mesh(wheelGeo, wheelMat); w.position.set(p[0], QUAY_TOP+0.42, p[1]); w.castShadow = true; cabG.add(w);
    });
    chassis(g);
    var cont = container(0); cont.position.set(0, TRUCK_DECK + 0.64, 0); cont.visible = false; g.add(cont);
    g.userData = { cont:cont, mat:0, start:-999, departAt:99, cabG:cabG };
    return g;
  }
  var trucks = [makeTruck(), makeTruck()];

  return trucks;
}
