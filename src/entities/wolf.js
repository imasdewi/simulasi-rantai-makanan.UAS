import * as THREE from 'three';

export function createWolfMesh() {
  const g = new THREE.Group();
  const fur = new THREE.MeshStandardMaterial({ color: 0x5b5c5e, roughness: 0.85 });

  const body = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.5, 1.1), fur);
  body.position.y = 0.55;
  body.castShadow = true;

  const head = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.6, 6), fur);
  head.rotation.x = Math.PI / 2;
  head.position.set(0, 0.62, 0.75);
  head.castShadow = true;

  const legs = [];
  for (const [lx, lz] of [[-0.18, 0.4], [0.18, 0.4], [-0.18, -0.4], [0.18, -0.4]]) {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.5, 6), fur);
    leg.position.set(lx, 0.25, lz);
    leg.castShadow = true;
    legs.push(leg);
  }

  g.add(body, head, ...legs);
  return g;
}
