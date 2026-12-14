import * as THREE from 'three';

export function createSky(scene, HORIZON) {
  /* Céu */
  var sky = new THREE.Mesh(
    new THREE.SphereGeometry(800, 32, 16),
    new THREE.ShaderMaterial({
      side: THREE.BackSide, depthWrite:false, fog:false,
      uniforms:{ top:{value:new THREE.Color('#04241A')}, mid:{value:new THREE.Color('#0b4143')}, hor:{value:HORIZON} },
      vertexShader:'varying vec3 vP; void main(){ vP=normalize(position); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
      fragmentShader:'uniform vec3 top; uniform vec3 mid; uniform vec3 hor; varying vec3 vP; void main(){ float h=clamp(vP.y,0.0,1.0); vec3 c=mix(hor,mid,smoothstep(0.0,0.16,h)); c=mix(c,top,smoothstep(0.10,0.62,h)); gl_FragColor=vec4(c,1.0); }'
    })
  );
  sky.renderOrder = -10;
  scene.add(sky);
}
