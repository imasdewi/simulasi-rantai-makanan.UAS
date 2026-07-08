import * as THREE from 'three';

export function setupLighting(scene) {
  const sun = new THREE.DirectionalLight(0xffd9a0, 2.2);
  sun.position.set(-30, 40, 20);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.left = -50;
  sun.shadow.camera.right = 50;
  sun.shadow.camera.top = 50;
  sun.shadow.camera.bottom = -50;
  scene.add(sun);

  const ambient = new THREE.AmbientLight(0x8fa6c2, 0.55);
  scene.add(ambient);

  const fill = new THREE.HemisphereLight(0xffe0b0, 0x4a3a2a, 0.4);
  scene.add(fill);

  return { sun, ambient, fill };
}
