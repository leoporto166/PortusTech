import * as THREE from 'three';
import { Water } from 'three/examples/jsm/objects/Water.js';
import { rnd } from '../utils/math.js';

export function createWater(scene, { hero, DPR, key }) {
  /* Mar: reflexo real e ondulação bem leve, com mapa de normais gerado por código */
  function normalMapTex(){
    var S = 256, c = document.createElement('canvas'); c.width = c.height = S;
    var g = c.getContext('2d'), img = g.createImageData(S, S), rr = rnd(5), waves = [];
    for (var i=0;i<14;i++){
      var th = rr()*Math.PI*2, f = 3 + Math.floor(rr()*14);
      waves.push({ kx:Math.round(Math.cos(th)*f), ky:Math.round(Math.sin(th)*f), ph:rr()*6.2832, a:(1/f)*(0.6+rr()*0.8) });
    }
    function h(x,y){ var s=0; for (var i=0;i<waves.length;i++){ var w=waves[i]; s += w.a*Math.sin(6.2831853*(w.kx*x + w.ky*y)/S + w.ph); } return s; }
    for (var y=0;y<S;y++) for (var x=0;x<S;x++){
      var dx = h(x+1,y)-h(x-1,y), dy = h(x,y+1)-h(x,y-1), nx = -dx*5, ny = -dy*5, nz = 1, l = Math.sqrt(nx*nx+ny*ny+nz*nz);
      var o = (y*S+x)*4;
      img.data[o] = (nx/l*0.5+0.5)*255; img.data[o+1] = (ny/l*0.5+0.5)*255; img.data[o+2] = (nz/l*0.5+0.5)*255; img.data[o+3] = 255;
    }
    g.putImageData(img, 0, 0);
    var t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
  }
  var water;
  if (Water){
    water = new Water(new THREE.PlaneGeometry(1600, 1600), {
      textureWidth: Math.max(256, Math.floor(hero.clientWidth*DPR*0.4)),
      textureHeight: Math.max(256, Math.floor(hero.clientHeight*DPR*0.4)),
      waterNormals: normalMapTex(),
      sunDirection: key.position.clone().normalize(),
      sunColor: 0xdff5ea,
      waterColor: 0x0b3a44,
      distortionScale: 0.55,
      fog: true
    });
    water.material.uniforms['size'].value = 6.0;
    /* O reflexo redesenha a cena inteira; quadro sim, quadro não é o bastante. */
    var refletir = water.onBeforeRender, quadro = 0;
    water.onBeforeRender = function(){
      if (quadro++ % 2 && !water.userData.forcar) return;
      water.userData.forcar = false;
      refletir.apply(this, arguments);
    };
  } else {
    water = new THREE.Mesh(new THREE.PlaneGeometry(1600, 1600), new THREE.MeshStandardMaterial({ color:0x0a3d47, roughness:0.3, metalness:0.25 }));
  }
  water.rotation.x = -Math.PI/2;
  scene.add(water);

  return water;
}
