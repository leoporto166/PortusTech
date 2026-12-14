import * as THREE from 'three';
import { rnd } from '../utils/math.js';

export function createContainerKit(R) {
  /* Contêineres */
  function ribTexture(){
    var c = document.createElement('canvas'); c.width = 256; c.height = 64;
    var g = c.getContext('2d');
    g.fillStyle = '#ffffff'; g.fillRect(0,0,256,64);
    for (var i=0;i<256;i+=8){ g.fillStyle='rgba(0,0,0,0.20)'; g.fillRect(i,0,3,64); g.fillStyle='rgba(255,255,255,0.35)'; g.fillRect(i+3,0,1,64); }
    g.fillStyle='rgba(0,0,0,0.28)'; g.fillRect(0,0,256,3); g.fillRect(0,61,256,3);
    var t = new THREE.CanvasTexture(c); t.anisotropy = 4; return t;
  }
  var RIB = ribTexture();
  var COLORS = ['#BFE6D3','#0A7EA4','#3DB4E0','#006B3F','#F3F8F5','#2f6f66','#7fb7a3'];
  var CMATS = COLORS.map(function(c){ return new THREE.MeshStandardMaterial({ color:c, map:RIB, roughness:0.6, metalness:0.28 }); });
  var kit = { geo: new THREE.BoxGeometry(3.05, 1.28, 1.2) };
  function container(mi){
    var m = new THREE.Mesh(kit.geo, CMATS[mi % CMATS.length]);
    m.castShadow = true; m.receiveShadow = true; return m;
  }
  function Inst(){ this.b = COLORS.map(function(){ return []; }); }
  Inst.prototype.add = function(mi,x,y,z){ this.b[mi % COLORS.length].push([x,y,z,0.8+R()*0.3]); };
  Inst.prototype.flush = function(parent){
    this.b.forEach(function(arr, mi){
      if (!arr.length) return;
      var im = new THREE.InstancedMesh(kit.geo, CMATS[mi], arr.length), m = new THREE.Matrix4(), c = new THREE.Color();
      arr.forEach(function(a, i){ m.makeTranslation(a[0],a[1],a[2]); im.setMatrixAt(i, m); c.setScalar(a[3]); im.setColorAt(i, c); });
      im.instanceMatrix.needsUpdate = true;
      if (im.instanceColor) im.instanceColor.needsUpdate = true;
      im.castShadow = true; im.receiveShadow = true; im.frustumCulled = false;
      parent.add(im);
    });
  };

  return Object.assign(kit, { COLORS, CMATS, container, Inst });
}
