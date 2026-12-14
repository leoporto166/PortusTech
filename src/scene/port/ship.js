import * as THREE from 'three';
import { rnd, clamp01 } from '../utils/math.js';
import { CH, DECK_L, XW, ZW, SHIP_Z, SHIP_Y } from '../constants.js';

export function createShip(scene, box, { COLORS, Inst, container }, matDark) {
  /* Navio: casco modelado em seções */
  function buildHull(){
    var N = 70, L = 40, xS = 19, M = 14;
    var RED = new THREE.Color('#5e2621'), NAVY = new THREE.Color('#1c4a55'), DECK = new THREE.Color('#3b4a45');
    var pos = [], col = [], idx = [];
    function bw(u){ if (u < 0.06) return 3.0 + 0.4*(u/0.06); if (u <= 0.72) return 3.4; var a = (u-0.72)/0.28; return 3.4*Math.sqrt(Math.max(0, 1-Math.pow(a,1.6))); }
    function keel(u){ var k = -1.6; if (u < 0.1) k = -1.6 + 1.0*Math.pow((0.1-u)/0.1, 2); if (u > 0.8) k = -1.6 + 2.0*Math.pow((u-0.8)/0.2, 1.7); return k; }
    function deckY(u){ return DECK_L + 0.8*Math.pow(Math.max(0,(u-0.78)/0.22), 2) + 0.15*Math.pow(Math.max(0,(0.12-u)/0.12), 2); }
    for (var s=0; s<=N; s++){
      var u = s/N, x0 = xS - L*u, b = bw(u), kl = keel(u), dk = deckY(u);
      var wl = Math.max(-0.4, kl+0.05);
      var fl = 0.10*clamp01((u-0.6)/0.35);
      var rake = 2.6*Math.pow(clamp01((u-0.9)/0.1), 2);
      var P = [
        [0, kl, RED], [b*0.55, kl+(wl-kl)*0.18, RED], [b*0.93, kl+(wl-kl)*0.6, RED], [b, wl, RED],
        [b, wl+0.001, NAVY], [b*(1+fl), dk, NAVY], [b*(1+fl), dk+0.001, DECK], [0, dk, DECK]
      ];
      var ring = [];
      for (var k=0;k<8;k++) ring.push([P[k][0], P[k][1], P[k][2]]);
      for (var k2=6;k2>=1;k2--) ring.push([-P[k2][0], P[k2][1], P[k2][2]]);
      ring.forEach(function(p){
        var x = x0 - rake*((p[1]-kl)/Math.max(0.01, dk-kl));
        pos.push(x, p[1], p[0]); col.push(p[2].r, p[2].g, p[2].b);
      });
    }
    for (var s2=0; s2<N; s2++) for (var k3=0;k3<M;k3++){
      var a = s2*M+k3, b2 = s2*M+(k3+1)%M, c = (s2+1)*M+k3, d = (s2+1)*M+(k3+1)%M;
      idx.push(a,b2,c, b2,d,c);
    }
    var cIdx = pos.length/3;
    pos.push(xS, (keel(0)+deckY(0))/2, 0); col.push(NAVY.r, NAVY.g, NAVY.b);
    for (var k4=0;k4<M;k4++) idx.push(cIdx, (k4+1)%M, k4);
    var geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    geo.setIndex(idx);
    geo.computeVertexNormals();
    return geo;
  }
  var ship = new THREE.Group(); scene.add(ship);
  var hull = new THREE.Mesh(buildHull(), new THREE.MeshStandardMaterial({ vertexColors:true, roughness:0.55, metalness:0.3, side:THREE.DoubleSide }));
  hull.castShadow = true; hull.receiveShadow = true; ship.add(hull);

  var hatchMat = new THREE.MeshStandardMaterial({ color:0x2b3c38, roughness:0.8, metalness:0.3 });
  box(26, 0.4, 6.4, hatchMat, -1.6, DECK_L-0.2, 0, ship);
  var railMat2 = new THREE.MeshStandardMaterial({ color:0x12303a, roughness:0.6, metalness:0.3 });
  [-3.36, 3.36].forEach(function(z){ box(31, 0.8, 0.07, railMat2, 2.5, DECK_L+0.4, z, ship); });

  /* Contêineres do navio: instanciados, menos a pilha de trabalho */
  var shipCargo = new Inst();
  var sr = rnd(99), WORK_BAY = 4;
  for (var bi=0; bi<8; bi++){
    var bxl = -13 + bi*3.05;
    for (var ri=0; ri<5; ri++){
      var rz = -2.4 + ri*1.2;
      if (bi === WORK_BAY && ri === 2) continue;
      var hh = 2 + Math.floor(sr()*4);
      if (bxl > 4) hh = Math.min(hh, 3);
      if (bi === WORK_BAY) hh = 2;
      var mi2 = Math.floor(sr()*COLORS.length);
      for (var lv=0; lv<hh; lv++) shipCargo.add(mi2 + (sr()<0.25?1:0), bxl, DECK_L + lv*CH + CH/2, rz);
    }
  }
  shipCargo.flush(ship);
  var workStack = [];
  for (var wj=0; wj<4; wj++){
    var wc = container(wj+1); wc.position.set(XW, DECK_L + wj*CH + CH/2, ZW); wc.visible = false; ship.add(wc); workStack.push(wc);
  }
  var workMat = [0,0,0,0];

  /* Superestrutura */
  var white = new THREE.MeshStandardMaterial({ color:0xc9d4cf, roughness:0.75 });
  var glass = new THREE.MeshStandardMaterial({ color:0x0a2b33, roughness:0.25, metalness:0.6 });
  var DH = DECK_L;
  box(5.2, 3.0, 6.4, white, 14.2, DH+1.5, 0, ship);
  box(4.6, 2.6, 6.0, white, 14.0, DH+4.3, 0, ship);
  box(3.9, 1.5, 7.6, white, 13.8, DH+6.35, 0, ship);
  box(3.95, 0.5, 7.65, glass, 13.8, DH+6.5, 0, ship);
  box(2.4, 0.5, 3.4, white, 14.0, DH+7.4, 0, ship);
  [[11.62, 0],[16.82, 0]].forEach(function(p){ box(0.05, 0.4, 5.4, glass, p[0], DH+2.0, 0, ship); });
  [-3.22, 3.22].forEach(function(z){ box(4.4, 0.4, 0.05, glass, 14.2, DH+2.0, z, ship); box(3.8, 0.4, 0.05, glass, 14.0, DH+4.6, z*0.93, ship); });
  box(0.05, 0.4, 4.8, glass, 11.7, DH+4.6, 0, ship);
  var funnel = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.15, 3.2, 20), new THREE.MeshStandardMaterial({ color:0x12303a, roughness:0.6, metalness:0.3 }));
  funnel.position.set(16.8, DH+5.4, 0); funnel.castShadow = true; ship.add(funnel);
  var fband = new THREE.Mesh(new THREE.CylinderGeometry(0.98, 1.1, 0.7, 20), new THREE.MeshStandardMaterial({ color:0x3DB4E0, roughness:0.6 }));
  fband.position.set(16.8, DH+5.5, 0); ship.add(fband);
  var mast = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.1, 3.2, 8), matDark); mast.position.set(14.0, DH+9.2, 0); ship.add(mast);
  box(1.4, 0.12, 0.12, matDark, 14.0, DH+9.4, 0, ship);
  box(0.9, 0.35, 0.9, matDark, 14.0, DH+8.0, 0, ship);
  /* Proa */
  box(3.6, 1.0, 3.6, white, -16.4, DH+0.5, 0, ship);
  var bmast = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 4.2, 8), white); bmast.position.set(-16.4, DH+3.0, 0); ship.add(bmast);
  box(1.1, 0.8, 1.0, matDark, -14.6, DH+0.5, 0, ship);

  ship.position.set(64, SHIP_Y, SHIP_Z);

  return { ship, workStack, workMat };
}
