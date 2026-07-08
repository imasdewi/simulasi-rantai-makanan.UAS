import * as THREE from 'three';

export function createRabbitMesh() {
  const g = new THREE.Group();
  const fur = new THREE.MeshStandardMaterial({ color: 0xcaa06a, roughness: 0.9 });

  const body = new THREE.Mesh(new THREE.SphereGeometry(0.4, 10, 10), fur);
  body.scale.set(1, 0.8, 1.3);
  body.position.y = 0.4;
  body.castShadow = true;

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.26, 10, 10), fur);
  head.position.set(0, 0.62, 0.42);
  head.castShadow = true;

  const earMat = new THREE.MeshStandardMaterial({ color: 0xe8c9a0 });
  const ear1 = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.4, 6), earMat);
  ear1.position.set(-0.1, 0.95, 0.4);
  ear1.rotation.z = 0.15;
  const ear2 = ear1.clone();
  ear2.position.x = 0.1;
  ear2.rotation.z = -0.15;

  g.add(body, head, ear1, ear2);
  return g;
}
