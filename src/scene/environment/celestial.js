import * as THREE from 'three';
import { rnd } from '../utils/math.js';
import { skyPoint } from '../utils/sky.js';

export function createCelestial(scene, camera) {
  /* Lua */
  var moonTex = (function(){
    var c = document.createElement('canvas'); c.width = c.height = 256; var g = c.getContext('2d');
    g.fillStyle = '#eef6f2'; g.fillRect(0,0,256,256);
    for (var i=0;i<14;i++){ var rg = g.createRadialGradient(0,0,0,0,0,1); }
    for (var m=0;m<16;m++){
      var x = 30 + Math.random()*196, y = 30 + Math.random()*196, r = 18 + Math.random()*40;
      var gr = g.createRadialGradient(x,y,0,x,y,r); gr.addColorStop(0,'rgba(120,140,138,0.30)'); gr.addColorStop(1,'rgba(120,140,138,0)');
      g.fillStyle = gr; g.fillRect(0,0,256,256);
    }
    for (var k=0;k<60;k++){
      var cx = Math.random()*256, cy = Math.random()*256, cr = 2 + Math.random()*7;
      g.fillStyle = 'rgba(100,118,116,0.28)'; g.beginPath(); g.arc(cx,cy,cr,0,6.283); g.fill();
      g.fillStyle = 'rgba(255,255,255,0.35)'; g.beginPath(); g.arc(cx-cr*0.25,cy-cr*0.25,cr*0.6,0,6.283); g.fill();
    }
    return new THREE.CanvasTexture(c);
  })();
  var moonPos = skyPoint(8.2, 5.6, 650);
  var moon = new THREE.Mesh(new THREE.SphereGeometry(7.6, 40, 24), new THREE.MeshBasicMaterial({ map:moonTex, fog:false }));
  moon.position.copy(moonPos); moon.renderOrder = -5; scene.add(moon);
  var glowTex = (function(){
    var c = document.createElement('canvas'); c.width = c.height = 256; var g = c.getContext('2d');
    var gr = g.createRadialGradient(128,128,0,128,128,128);
    gr.addColorStop(0,'rgba(255,246,220,0.40)'); gr.addColorStop(0.3,'rgba(235,235,215,0.12)'); gr.addColorStop(1,'rgba(200,225,220,0)');
    g.fillStyle = gr; g.fillRect(0,0,256,256); return new THREE.CanvasTexture(c);
  })();
  var MOON_UNIT = 7.6;
  var glow = new THREE.Sprite(new THREE.SpriteMaterial({ map:glowTex, transparent:true, blending:THREE.AdditiveBlending, depthWrite:false, fog:false }));
  glow.position.copy(moonPos); glow.scale.set(150, 150, 1); scene.add(glow);
  function placeMoon(w, h, aspect){
    /* A Lua fica presa à tela: sempre redonda, com tamanho proporcional à altura (ou à largura, no celular) */
    var D = 650, halfH = D*Math.tan(THREE.MathUtils.degToRad(camera.fov/2)), halfW = halfH*aspect;
    var wide = aspect > 1.1, rpx = wide ? 0.04*h : Math.max(18, Math.min(0.028*h, 0.056*w)), rH = rpx/(h/2);
    var nx = wide ? 0.40 : 0.62, ny = wide ? 0.74 : 0.76;
    camera.add(moon); camera.add(glow);
    moon.position.set(nx*halfW, ny*halfH, -D); moon.scale.setScalar(rH*halfH/MOON_UNIT);
    glow.position.copy(moon.position); glow.scale.setScalar(rH*halfH*9);
  }

  /* Estrelas */
  (function(){
    var pts = [], sr2 = rnd(77);
    for (var i=0;i<260;i++){ var p = skyPoint(-34 + sr2()*68, 1.5 + sr2()*7.5, 700); pts.push(p.x, p.y, p.z); }
    var geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
    var st = new THREE.Points(geo, new THREE.PointsMaterial({ color:0xdff5ea, size:1.6, sizeAttenuation:false, transparent:true, opacity:0.75, fog:false, depthWrite:false }));
    st.frustumCulled = false; scene.add(st);
  })();

  /* Nuvens finas, que andam devagar */
  function cloudTex(seed){
    var c = document.createElement('canvas'); c.width = 512; c.height = 128; var g = c.getContext('2d'), rr = rnd(seed);
    for (var i=0;i<70;i++){
      var x = 30 + rr()*452, y = 64 + (rr()-0.5)*(rr()*44), r = 14 + rr()*38;
      var gr = g.createRadialGradient(x,y,0,x,y,r); gr.addColorStop(0,'rgba(255,255,255,0.20)'); gr.addColorStop(1,'rgba(255,255,255,0)');
      g.fillStyle = gr; g.fillRect(0,0,512,128);
    }
    return new THREE.CanvasTexture(c);
  }
  var clouds = [];
  [[-24,2.6,26,6,0.55],[-8,6.4,30,6,0.4],[5.5,5.4,34,5,0.5],[14,3.4,28,6,0.5],[22,6.0,24,5,0.4],[-17,4.4,22,5,0.45],[1,2.0,36,6,0.45]].forEach(function(cd, i){
    var p = skyPoint(cd[0], cd[1], 720);
    var s = new THREE.Sprite(new THREE.SpriteMaterial({ map:cloudTex(11+i*7), color:0x9fc7cc, transparent:true, opacity:cd[4], fog:false, depthWrite:false }));
    var wd = 720*Math.tan(cd[2]*Math.PI/360)*2, ht = 720*Math.tan(cd[3]*Math.PI/360)*2;
    s.scale.set(wd, ht, 1); s.position.copy(p); s.userData.speed = 0.5 + (i%3)*0.25; s.userData.x0 = p.x; scene.add(s); clouds.push(s);
  });
  function driftClouds(dt){
    clouds.forEach(function(s){ s.position.x += dt*s.userData.speed; if (s.position.x > s.userData.x0 + 90) s.position.x = s.userData.x0 - 90; });
  }

  return { moon, clouds, placeMoon, driftClouds };
}
