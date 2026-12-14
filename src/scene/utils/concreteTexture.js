import * as THREE from 'three';

export function concreteTex(rx, ry){
  var c = document.createElement('canvas'); c.width = c.height = 256;
  var g = c.getContext('2d');
  g.fillStyle = '#5c6b67'; g.fillRect(0,0,256,256);
  for (var i=0;i<2600;i++){ var v = 70 + Math.floor(Math.random()*50); g.fillStyle = 'rgba('+v+','+(v+12)+','+(v+8)+',0.25)'; g.fillRect(Math.random()*256, Math.random()*256, 2, 2); }
  g.strokeStyle = 'rgba(20,30,28,0.35)'; g.lineWidth = 2; g.strokeRect(0,0,256,256);
  var t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx || 75, ry || 13.25); t.anisotropy = 4; return t;
}
