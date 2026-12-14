import * as THREE from 'three';

var SKYPOS = new THREE.Vector3(-8, 21, 84);

/** Converte azimute/elevação (graus) em um ponto do céu. */
export function skyPoint(az, el, dist) {
  var a = az * Math.PI / 180, e = el * Math.PI / 180;
  return new THREE.Vector3(SKYPOS.x + Math.sin(a) * Math.cos(e) * dist, SKYPOS.y + Math.sin(e) * dist, SKYPOS.z - Math.cos(a) * Math.cos(e) * dist);
}
