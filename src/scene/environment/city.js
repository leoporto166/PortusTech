import * as THREE from 'three';
import { rnd } from '../utils/math.js';
import { concreteTex } from '../utils/concreteTexture.js';
import { GROUND_Y } from '../constants.js';

export function createCity(scene, box) {
  /* Fundo: mar aberto, margem de concreto e cidade de vidro */
  /* Reflexo do céu para o vidro dos prédios */
  function envCube(){
    var S = 64;
    function cv(){ var c = document.createElement('canvas'); c.width = c.height = S; return c; }
    function side(spot){
      var c = cv(), g = c.getContext('2d'), gr = g.createLinearGradient(0,0,0,S);
      gr.addColorStop(0,'#04241A'); gr.addColorStop(0.42,'#0b4143'); gr.addColorStop(0.5,'#2a7f80'); gr.addColorStop(0.52,'#0a2f33'); gr.addColorStop(1,'#071d20');
      g.fillStyle = gr; g.fillRect(0,0,S,S);
      if (spot){ var rg = g.createRadialGradient(S/2,S*0.4,0,S/2,S*0.4,8); rg.addColorStop(0,'rgba(255,255,255,1)'); rg.addColorStop(1,'rgba(255,255,255,0)'); g.fillStyle = rg; g.fillRect(0,0,S,S); }
      return c;
    }
    function flat(col){ var c = cv(), g = c.getContext('2d'); g.fillStyle = col; g.fillRect(0,0,S,S); return c; }
    var t = new THREE.CubeTexture([side(),side(),flat('#04241A'),flat('#071d20'),side(),side(true)]);
    t.needsUpdate = true; return t;
  }
  var ENV = envCube();

  /* Fachada de prédio: vidro com reflexo, caixilhos e janelas acesas */
  function makeFacade(top, bot, litP, glassy){
    var W = 256, H = 384, CW = 32;
    var c = document.createElement('canvas'); c.width = W; c.height = H;
    var g = c.getContext('2d'), gr = g.createLinearGradient(0,0,0,H);
    gr.addColorStop(0, top); gr.addColorStop(1, bot); g.fillStyle = gr; g.fillRect(0,0,W,H);
    var e = document.createElement('canvas'); e.width = W; e.height = H;
    var ge = e.getContext('2d'); ge.fillStyle = '#000'; ge.fillRect(0,0,W,H);
    var rr = rnd(Math.floor(Math.random()*1e6)+1);
    for (var r=0;r<12;r++) for (var cc=0;cc<8;cc++){
      var x = cc*CW, y = r*CW;
      var sh = glassy ? 0.5 + rr()*0.4 : 0.25 + rr()*0.2;
      g.fillStyle = glassy ? 'rgba('+Math.floor(110*sh)+','+Math.floor(185*sh)+','+Math.floor(200*sh)+',0.6)' : 'rgba(8,20,24,0.78)';
      g.fillRect(x+3, y+4, CW-6, CW-8);
      if (rr() < litP){
        ge.fillStyle = rr() < 0.7 ? 'rgb(255,214,150)' : 'rgb(200,235,255)';
        ge.fillRect(x+4, y+5, CW-8, CW-10);
        g.fillStyle = 'rgba(255,230,170,0.55)'; g.fillRect(x+4, y+5, CW-8, CW-10);
      }
    }
    g.strokeStyle = 'rgba(5,18,22,0.85)'; g.lineWidth = 2;
    for (var i=0;i<=8;i++){ g.beginPath(); g.moveTo(i*CW,0); g.lineTo(i*CW,H); g.stroke(); }
    for (var j=0;j<=12;j++){ g.beginPath(); g.moveTo(0,j*CW); g.lineTo(W,j*CW); g.stroke(); }
    var map = new THREE.CanvasTexture(c), emi = new THREE.CanvasTexture(e);
    [map, emi].forEach(function(t){ t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4; });
    return new THREE.MeshStandardMaterial({
      map:map, emissiveMap:emi, emissive:0xffffff, emissiveIntensity:0.9,
      roughness: glassy ? 0.16 : 0.8, metalness: glassy ? 0.75 : 0.1,
      envMap:ENV, envMapIntensity: glassy ? 1.1 : 0.2
    });
  }
  function facadeGeo(w,h,d){
    var g = new THREE.BoxGeometry(w,h,d), uv = g.attributes.uv, TW = 12, TH = 18;
    for (var i=0;i<24;i++){
      var f = Math.floor(i/4), u = uv.getX(i), v = uv.getY(i);
      if (f < 2) uv.setXY(i, u*d/TW, v*h/TH);
      else if (f >= 4) uv.setXY(i, u*w/TW, v*h/TH);
    }
    /* Fachadas primeiro e teto/base depois: 2 chamadas de desenho por prédio em vez de 6 */
    var ix = Array.from(g.index.array);
    g.setIndex(ix.slice(0,12).concat(ix.slice(24,36), ix.slice(12,24)));
    g.clearGroups(); g.addGroup(0, 24, 0); g.addGroup(24, 12, 2);
    return g;
  }
  var FACADES = [
    makeFacade('#5aa6af','#1f4f58',0.22,true),
    makeFacade('#4a82ad','#1c3f5c',0.20,true),
    makeFacade('#3f7a75','#17332f',0.18,true),
    makeFacade('#8a9a96','#3a4a47',0.26,false),
    makeFacade('#62929c','#23505b',0.30,true)
  ];
  var roofB = new THREE.MeshStandardMaterial({ color:0x2a3836, roughness:0.9 });
  var antMat = new THREE.MeshStandardMaterial({ color:0x1c2a28, roughness:0.6, metalness:0.5 });
  var CR = rnd(321);
  function addBuilding(x,z,w,d,h,vi){
    var mat = FACADES[vi % FACADES.length], mats = [mat,mat,roofB,roofB,mat,mat];
    var m = new THREE.Mesh(facadeGeo(w,h,d), mats); m.position.set(x, GROUND_Y + h/2, z); scene.add(m);
    var top = h;
    if (h > 38 && CR() < 0.6){
      var w2 = w*0.62, d2 = d*0.62, h2 = h*0.25, t = new THREE.Mesh(facadeGeo(w2,h2,d2), mats);
      t.position.set(x, GROUND_Y + h + h2/2, z); scene.add(t); top += h2;
    }
    var rb = new THREE.Mesh(new THREE.BoxGeometry(w*0.3, 3, d*0.3), roofB);
    rb.position.set(x + (CR()-0.5)*w*0.3, GROUND_Y + top + 1.5, z); scene.add(rb);
    if (top > 50 && CR() < 0.6){
      var an = new THREE.Mesh(new THREE.CylinderGeometry(0.2,0.3,14,6), antMat);
      an.position.set(x, GROUND_Y + top + 7, z); scene.add(an);
    }
  }

  /* Margem de concreto do outro lado da água */
  var wallTex = (function(){
    var c = document.createElement('canvas'); c.width = 256; c.height = 64; var g = c.getContext('2d');
    g.fillStyle = '#707e7a'; g.fillRect(0,0,256,64);
    for (var i=0;i<900;i++){ var v = 90 + Math.floor(Math.random()*50); g.fillStyle = 'rgba('+v+','+(v+10)+','+(v+6)+',0.22)'; g.fillRect(Math.random()*256, Math.random()*64, 3, 2); }
    for (var s=0;s<256;s+=64){ g.fillStyle = 'rgba(15,28,26,0.35)'; g.fillRect(s,0,2,64); }
    g.fillStyle = 'rgba(15,28,26,0.3)'; g.fillRect(0,31,256,2);
    g.fillStyle = 'rgba(8,24,26,0.35)'; g.fillRect(0,50,256,14);
    var t = new THREE.CanvasTexture(g.canvas); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1700/16, 1); t.anisotropy = 4; return t;
  })();
  var SHORE_Z = -300;
  var shoreWall = new THREE.Mesh(new THREE.BoxGeometry(1700, 4.5, 60), new THREE.MeshStandardMaterial({ map:wallTex, roughness:0.95 }));
  shoreWall.position.set(0, GROUND_Y-2.25, SHORE_Z); scene.add(shoreWall);
  var behind = new THREE.Mesh(new THREE.PlaneGeometry(1700, 480), new THREE.MeshStandardMaterial({ color:0x2e3d3a, roughness:1 }));
  behind.rotation.x = -Math.PI/2; behind.position.set(0, GROUND_Y+0.002, -570); scene.add(behind);
  var promTex = concreteTex(425, 4.5);
  var prom = new THREE.Mesh(new THREE.PlaneGeometry(1700, 18), new THREE.MeshStandardMaterial({ map:promTex, color:0xdfe8e4, roughness:0.9 }));
  prom.rotation.x = -Math.PI/2; prom.position.set(0, GROUND_Y+0.004, -279); scene.add(prom);
  box(1700, 0.9, 0.12, antMat, 0, GROUND_Y+0.5, -270.6);
  var treeG = new THREE.SphereGeometry(2.0, 8, 6), treeM = new THREE.MeshStandardMaterial({ color:0x1d4d3c, roughness:1 });
  var treeN = 0, treeXs = [];
  for (var tx=-320; tx<=320; tx+=5 + CR()*4){ treeXs.push(tx); }
  var trees = new THREE.InstancedMesh(treeG, treeM, treeXs.length), tm = new THREE.Matrix4();
  treeXs.forEach(function(x, i){ var s = 0.8 + CR()*0.6; tm.makeScale(s, s*(0.9+CR()*0.5), s); tm.setPosition(x, GROUND_Y + 2.0*s, -286 - CR()*3); trees.setMatrixAt(i, tm); });
  trees.instanceMatrix.needsUpdate = true; trees.frustumCulled = false; scene.add(trees);

  var citySlots = [], predios = [];
  /* Cidade: três fileiras de prédios atrás da margem */
  [
    { z:-318, hmin:8, hmax:24, wmin:14, wmax:28, gap:2 },
    { z:-356, hmin:16, hmax:36, wmin:16, wmax:32, gap:3 },
    { z:-404, hmin:26, hmax:48, wmin:18, wmax:36, gap:2 }
  ].forEach(function(row, ri){
    var x = -300;
    while (x < 300){
      var w = row.wmin + CR()*(row.wmax-row.wmin), d = w*(0.7 + CR()*0.5);
      var hh = row.hmin + Math.pow(CR(), 1.3)*(row.hmax-row.hmin);
      if (x < -30 && CR() < 0.25) hh *= 1.7;
      if (x > 15 && x < 120) hh = Math.min(hh, 20 + ri*3);
      var bz = row.z - CR()*10, bv = Math.floor(CR()*5), n0 = scene.children.length;
      addBuilding(x + w/2, bz, w, d, hh, bv);
      var pecas = scene.children.slice(n0);
      predios.push({ x:x + w/2, z:bz, w:w, d:d, pecas:pecas.map(function(m){ return { m:m, y:m.position.y }; }) });
      if (ri === 0) citySlots.push({ x:x + w/2, z:bz, w:w, h:hh, meshes:scene.children.slice(n0) });
      x += w + row.gap + CR()*4;
    }
  });

  /* Celular e tablet: três torres que só encostam no pé das letras do título gigante.
     A altura é calculada pela tela, para o nome continuar inteiro à vista. */
  var torres = new THREE.Group(); scene.add(torres);
  /* [posição na tela de -1 a 1, largura na tela, quanto da letra cobre] */
  var TORRES = [[-0.69, 0.15, 0.20], [-0.03, 0.14, 0.26], [0.69, 0.15, 0.20]];
  /* Computador: o prédio que cair na frente do P é encurtado até cobrir só o pé da letra */
  function liberarP(cam, letras){
    var limite = letras.base + (letras.topo - letras.base)*0.28, v = new THREE.Vector3();
    predios.forEach(function(p){
      p.pecas.forEach(function(q){ q.m.scale.y = 1; q.m.position.y = q.y; });
      if (window.innerWidth < 1100) return;
      var alto = 0;
      p.pecas.forEach(function(q){
        var g = q.m.geometry;
        if (g.type === 'CylinderGeometry') return; // antena é fina, não tapa letra
        if (!g.boundingBox) g.computeBoundingBox();
        alto = Math.max(alto, q.y + g.boundingBox.max.y - GROUND_Y);
      });
      var zf = p.z + p.d/2;
      var e = v.set(p.x - p.w/2, GROUND_Y + alto, zf).project(cam).x, dir = v.set(p.x + p.w/2, GROUND_Y + alto, zf).project(cam).x;
      if (dir < -0.97 || e > -0.73) return;
      var topo = v.set(p.x, GROUND_Y + alto, zf).project(cam).y;
      if (topo <= limite) return;
      var lo = 0.1, hi = 1;
      for (var i=0;i<16;i++){
        var k = (lo + hi)/2;
        if (v.set(p.x, GROUND_Y + alto*k, zf).project(cam).y > limite) hi = k; else lo = k;
      }
      p.pecas.forEach(function(q){ q.m.scale.y = lo; q.m.position.y = GROUND_Y + (q.y - GROUND_Y)*lo; });
    });
  }
  function layoutTorres(camera, letras){
    torres.children.slice().forEach(function(m){ torres.remove(m); m.geometry.dispose(); });
    if (!letras) return;
    var cam = camera.clone(), u = camera.userData, Z = -395;
    cam.clear(); // sem o título, que é filho da câmera
    cam.position.set(camera.position.x, u.camY, u.dist - 4);
    cam.lookAt(camera.position.x, u.lookY, -4);
    cam.updateMatrixWorld(true);
    liberarP(cam, letras);
    if (window.innerWidth >= 1100) return;
    function ponto(nx, ny){
      var d = new THREE.Vector3(nx, ny, 0.5).unproject(cam).sub(cam.position);
      return d.multiplyScalar((Z - cam.position.z)/d.z).add(cam.position);
    }
    TORRES.forEach(function(t, i){
      var ny = letras.base + (letras.topo - letras.base)*t[2];
      var p = ponto(t[0], ny), w = ponto(t[0] + t[1], ny).x - p.x, d = w*0.8;
      var mat = FACADES[[0, 4, 1][i]], mats = [mat,mat,roofB,roofB,mat,mat];
      var h = p.y - GROUND_Y, hc = Math.min(9, h*0.1);
      var corpo = new THREE.Mesh(facadeGeo(w, h - hc, d), mats);
      corpo.position.set(p.x, GROUND_Y + (h - hc)/2, Z);
      var coroa = new THREE.Mesh(facadeGeo(w*0.62, hc, d*0.62), mats);
      coroa.position.set(p.x, GROUND_Y + h - hc/2, Z);
      torres.add(corpo, coroa);
    });
  }

  return { trees, treeXs, citySlots, layoutTorres };
}
