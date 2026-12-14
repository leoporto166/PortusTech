import * as THREE from 'three';
import { QUAY_TOP } from '../constants.js';
import { concreteTex } from '../utils/concreteTexture.js';

export function createQuay(scene, box) {
  /* Cais e terra firme */
  var quayBody = box(300, 4, 53, new THREE.MeshStandardMaterial({ color:0x2a3a38, roughness:0.9 }), 0, QUAY_TOP-2.0, -33.5);
  var quayTop = new THREE.Mesh(new THREE.PlaneGeometry(300, 53), new THREE.MeshStandardMaterial({ map:concreteTex(75, 13.25), color:0xffffff, roughness:0.92 }));
  quayTop.rotation.x = -Math.PI/2; quayTop.position.set(0, QUAY_TOP+0.004, -33.5); quayTop.receiveShadow = true; scene.add(quayTop);
  box(300, 0.03, 0.3, new THREE.MeshStandardMaterial({ color:0xc9b44f, roughness:0.8 }), 0, QUAY_TOP+0.02, -7.7);
  var lane = new THREE.Mesh(new THREE.PlaneGeometry(300, 3.4), new THREE.MeshStandardMaterial({ color:0x2f3a38, roughness:0.95 }));
  lane.rotation.x = -Math.PI/2; lane.position.set(0, QUAY_TOP+0.012, -12); lane.receiveShadow = true; scene.add(lane);
  var railMat = new THREE.MeshStandardMaterial({ color:0x1d2928, roughness:0.5, metalness:0.6 });
  box(300, 0.08, 0.22, railMat, 0, QUAY_TOP+0.05, -9);
  box(300, 0.08, 0.22, railMat, 0, QUAY_TOP+0.05, -15);
  var fender = new THREE.MeshStandardMaterial({ color:0x15211f, roughness:0.8 });
  for (var f=-145; f<=145; f+=7.5){ box(0.5, 1.9, 0.4, fender, f, 0.6, -6.8); }
  var bollMat = new THREE.MeshStandardMaterial({ color:0x1b2624, roughness:0.5, metalness:0.5 });
  for (var bx=-140; bx<=140; bx+=15){ var bol = new THREE.Mesh(new THREE.CylinderGeometry(0.28,0.36,0.6,10), bollMat); bol.position.set(bx, QUAY_TOP+0.3, -8.1); bol.castShadow = true; scene.add(bol); }
}
