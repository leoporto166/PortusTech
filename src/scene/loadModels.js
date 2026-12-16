import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { OBJLoader } from 'three/examples/jsm/loaders/OBJLoader.js';
import { rnd } from './utils/math.js';
import { skyPoint } from './utils/sky.js';
import { QUAY_TOP, CH, DECK_L, XW, GROUND_Y } from './constants.js';
import { ASSETS } from './assets.js';

export function loadModels({ scene, kit, moon, clouds, trees, treeXs, citySlots, trucks, ship, workStack }) {
  var { COLORS, CMATS, Inst } = kit;

  /* ===== Modelos e imagens reais (arquivos na pasta assets/) ===== */
  function aurl(n){ return ASSETS[n]; }
  /* Cada arquivo entra em "pendentes" e só sai depois de aplicado na cena (ou de falhar). */
  var pendentes = [];
  function seguir(tarefa){ pendentes.push(tarefa.catch(function(){})); }
  function baixar(name){ return fetch(aurl(name)).then(function(r){ if (!r.ok) throw 0; return r.arrayBuffer(); }); }
  function getBuf(name, cb){ seguir(baixar(name).then(cb)); }
  function getGLB(name, cb, download){ seguir((download || baixar(name)).then(function(buf){
    return new Promise(function(ok, falha){ new GLTFLoader().parse(buf, '', ok, falha); });
  }).then(cb)); }
  function loadTex(name, cb){ seguir(new THREE.TextureLoader().loadAsync(aurl(name)).then(function(t){ t.anisotropy = 4; cb(t); })); }
  /* Espera também o que é pedido no meio do caminho (o navio vem depois do contêiner). */
  function esperarTudo(){
    var n = pendentes.length;
    return Promise.all(pendentes).then(function(){ if (pendentes.length > n) return esperarTudo(); });
  }

  /* Lua: foto real */
  loadTex('moon.jpg', function(t){ moon.material.map = t; moon.material.color.setRGB(1.3,1.24,1.05); moon.material.needsUpdate = true; moon.rotation.y = 2.2; });

  /* Nuvens: textura real de nuvem */
  loadTex('smoke.png', function(t){
    clouds.forEach(function(s){ scene.remove(s); });
    clouds.length = 0;
    var cr = rnd(901);
    [[-26,3.0,9,0.9],[-14,6.4,8,1.0],[-3,3.6,10,0.8],[6,6.0,9,0.9],[16,3.2,9,0.9],[24,5.8,8,0.8],[-20,5.0,7,0.7],[2,8.0,7,0.6]].forEach(function(cd, i){
      var sp = 0.5 + (i%3)*0.25;
      for (var k=0;k<7;k++){
        var az = cd[0] + (cr()-0.5)*cd[2]*0.9, el = cd[1] + (cr()-0.5)*cd[2]*0.18;
        var p = skyPoint(az, el, 720), sz = 720*Math.tan(cd[2]*(0.28+cr()*0.16)*Math.PI/360)*2;
        var m = new THREE.Sprite(new THREE.SpriteMaterial({ map:t, color:0xb9d9de, transparent:true, opacity:cd[3]*(0.28+cr()*0.22), fog:false, depthWrite:false }));
        m.material.rotation = cr()*6.28;
        m.scale.set(sz*1.5, sz*0.8, 1); m.position.copy(p); m.userData.speed = sp; m.userData.x0 = p.x; scene.add(m); clouds.push(m);
      }
    });
  });

  /* Árvores: tronco 3D real + copa */
  getBuf('tree.obj', function(buf){
    var og = new OBJLoader().parse(new TextDecoder().decode(buf)), meshes = [];
    og.traverse(function(o){ if (o.isMesh) meshes.push(o); });
    if (!meshes.length) return;
    var bb = new THREE.Box3().setFromObject(og), hh = bb.max.y - bb.min.y, base = bb.min.y, kS = 7.5/hh;
    scene.remove(trees);
    var tmat = new THREE.Matrix4(), q = new THREE.Quaternion(), sv = new THREE.Vector3(), pv = new THREE.Vector3(), up = new THREE.Vector3(0,1,0);
    var leafPos = [], clumps = [[0,6.0,0,2.1],[1.5,5.0,0.4,1.6],[-1.5,5.2,-0.3,1.7],[0.3,7.2,0.2,1.5],[0.2,4.6,1.5,1.4],[-0.3,5.6,-1.5,1.5]];
    clumps.forEach(function(c){
      var ig = new THREE.IcosahedronGeometry(c[3], 1); ig.translate(c[0], c[1], c[2]);
      var pa = ig.attributes.position.array; for (var i=0;i<pa.length;i++) leafPos.push(pa[i]);
    });
    var leafGeo = new THREE.BufferGeometry(); leafGeo.setAttribute('position', new THREE.Float32BufferAttribute(leafPos, 3)); leafGeo.computeVertexNormals();
    var instList = meshes.map(function(m){
      var geo = m.geometry.clone(); geo.translate(-(bb.min.x+bb.max.x)/2, -base, -(bb.min.z+bb.max.z)/2); geo.scale(kS, kS, kS);
      var im = new THREE.InstancedMesh(geo, new THREE.MeshStandardMaterial({ color:0x4a3a2e, roughness:1 }), treeXs.length);
      im.frustumCulled = false; scene.add(im); return im;
    });
    var li = new THREE.InstancedMesh(leafGeo, new THREE.MeshStandardMaterial({ color:0x2f7a52, roughness:0.95, flatShading:true }), treeXs.length);
    li.frustumCulled = false; scene.add(li); instList.push(li);
    var tr2 = rnd(612);
    treeXs.forEach(function(x, i){
      var s = 0.8 + tr2()*0.6; q.setFromAxisAngle(up, tr2()*6.28); sv.set(s, s*(0.9+tr2()*0.3), s); pv.set(x, GROUND_Y, -286 - tr2()*3);
      tmat.compose(pv, q, sv);
      instList.forEach(function(im){ im.instanceMatrix.needsUpdate = true; im.setMatrixAt(i, tmat); });
    });
    instList.forEach(function(im){ im.instanceMatrix.needsUpdate = true; });
  });

  /* Geometrias "assadas" (transformações dos nós aplicadas) de um glTF */
  function bakeMeshes(root, fn){
    root.updateMatrixWorld(true);
    root.traverse(function(o){
      if (!o.isMesh) return;
      var geo = o.geometry.clone(); geo.applyMatrix4(o.matrixWorld);
      fn(geo, o.material, o);
    });
  }

  /* Caminhão: cavalo mecânico 3D real */
  getGLB('truck.glb', function(gl){
    var K = 1.4, root = gl.scene;
    root.traverse(function(o){ if (o.isMesh){ o.castShadow = true; o.receiveShadow = true; if (o.material && o.material.color) o.material.color.setRGB(2.3,2.3,2.5); } });
    var holder = new THREE.Group(); holder.add(root);
    holder.scale.setScalar(K); holder.rotation.y = -Math.PI/2;
    holder.position.set(-3.9 + 0.97*K, QUAY_TOP + 0.59*K, 0);
    trucks.forEach(function(tr){
      var cabG = tr.userData.cabG;
      while (cabG.children.length) cabG.remove(cabG.children[0]);
      cabG.add(holder.clone());
    });
  });

  /* Contêiner 3D real; depois, o navio de contêiner com a carga refeita */
  var SHIP_K = 0.5;
  function buildCargo(){
    var cargo = new Inst(), sr = rnd(99);
    function bay(bxl, rows, maxH){
      for (var ri=0; ri<rows; ri++){
        var rz = (ri - (rows-1)/2)*1.2;
        var isWork = Math.abs(bxl - XW) < 0.01 && ri === (rows-1)/2;
        if (isWork) continue;
        var hh = 2 + Math.floor(sr()*(maxH-1));
        if (Math.abs(bxl - XW) < 3.2) hh = 2;
        var mi2 = Math.floor(sr()*COLORS.length);
        for (var lv=0; lv<hh; lv++) cargo.add(mi2 + (sr()<0.25?1:0), bxl, DECK_L + lv*CH + CH/2, rz);
      }
    }
    for (var i=0;i<5;i++) bay(XW - 6.1 + i*3.05, 5, 4);
    for (var j=0;j<6;j++) bay(-8.0 - j*3.05, j>=4 ? 3 : 5, 4);
    return cargo;
  }
  function useShipModel(gl){
    var keep = workStack;
    ship.children.slice().forEach(function(c){ if (keep.indexOf(c) < 0) ship.remove(c); });
    var m = new THREE.Group(); m.add(gl.scene);
    gl.scene.traverse(function(o){
      if (!o.isMesh) return;
      if (/Containers/.test(o.name)) { o.visible = false; return; }
      o.castShadow = true; o.receiveShadow = true;
    });
    m.scale.setScalar(SHIP_K); m.rotation.y = Math.PI; m.position.set(0, DECK_L - 7.4*SHIP_K, 0);
    ship.add(m);
    buildCargo().flush(ship);
  }
  /* O navio é o arquivo maior: baixa junto com o resto e só é montado depois do contêiner. */
  var navio = baixar('ship.glb'); navio.catch(function(){});
  getGLB('container.glb', function(gl){
    var geo = null, tex = null;
    bakeMeshes(gl.scene, function(g, mat){ if (!geo){ geo = g; tex = mat.map; } });
    if (!geo) return;
    geo.computeBoundingBox(); var bb = geo.boundingBox, c = bb.getCenter(new THREE.Vector3()), sz = bb.getSize(new THREE.Vector3());
    geo.translate(-c.x, -c.y, -c.z); geo.scale(3.05/sz.x, 1.28/sz.y, 1.2/sz.z);
    var old = kit.geo; kit.geo = geo;
    CMATS.forEach(function(mt, i){
      mt.map = tex; var col = new THREE.Color(COLORS[i]); mt.color.setRGB(Math.min(2.4, col.r*3.2+0.2), Math.min(2.4, col.g*3.2+0.2), Math.min(2.4, col.b*3.2+0.2)); mt.roughness = 0.7; mt.needsUpdate = true;
    });
    scene.traverse(function(o){ if (o.geometry === old) o.geometry = geo; });
    getGLB('ship.glb', useShipModel, navio);
  });

  /* Prédio 3D real nas margens (fileira da frente) */
  getGLB('predio.glb', function(gl){
    var parts = [];
    bakeMeshes(gl.scene, function(g, mat){ parts.push({ g:g, m:mat }); });
    var bb = new THREE.Box3(); parts.forEach(function(p){ p.g.computeBoundingBox(); bb.union(p.g.boundingBox); });
    var cx = (bb.min.x+bb.max.x)/2, cz = (bb.min.z+bb.max.z)/2, H = bb.max.y - bb.min.y, W = Math.max(bb.max.x-bb.min.x, bb.max.z-bb.min.z);
    parts.forEach(function(p){ p.g.translate(-cx, -bb.min.y, -cz); });
    var slots = citySlots.filter(function(s){ return Math.abs(s.x) < 230; });
    if (!slots.length) return;
    slots.forEach(function(s){ s.meshes.forEach(function(o){ scene.remove(o); }); });
    var mats = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0,1,0), sc = new THREE.Vector3(), pv = new THREE.Vector3();
    var br = rnd(1313), place = slots.map(function(s){
      var k = Math.min((s.h*1.25 + 8)/H, (s.w*1.6)/W);
      return { x:s.x, z:s.z, k:k, ry: br() < 0.5 ? 0 : Math.PI };
    });
    parts.forEach(function(p){
      var mat = p.m.clone(); if (mat.map){ mat.emissiveMap = mat.map; mat.emissive = new THREE.Color(0x6c7f84); mat.emissiveIntensity = 0.55; }
      mat.fog = true;
      var im = new THREE.InstancedMesh(p.g, mat, place.length);
      place.forEach(function(pl, i){ q.setFromAxisAngle(up, pl.ry); sc.setScalar(pl.k); pv.set(pl.x, GROUND_Y, pl.z); mats.compose(pv, q, sc); im.setMatrixAt(i, mats); });
      im.instanceMatrix.needsUpdate = true; im.frustumCulled = false; scene.add(im);
    });
  });

  return esperarTudo();
}
