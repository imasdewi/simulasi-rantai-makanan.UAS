import * as THREE from 'three';

function makeAcacia(x, z) {
  const g = new THREE.Group();
  const trunk = new THREE.Mesh(
    new THREE.CylinderGeometry(0.15, 0.25, 3, 6),
    new THREE.MeshStandardMaterial({ color: 0x4a3324 })
  );
  trunk.position.y = 1.5;
  trunk.castShadow = true;

  const canopy = new THREE.Mesh(
    new THREE.ConeGeometry(2.6, 0.9, 8),
    new THREE.MeshStandardMaterial({ color: 0x4c6b2f })
  );
  canopy.position.y = 3.2;
  canopy.castShadow = true;

  g.add(trunk, canopy);
  g.position.set(x, 0, z);
  return g;
}

export function scatterTrees(scene) {
  const spots = [[-8, -5], [7, -6], [-9, 5], [8, 4]];
  spots.forEach(([x, z]) => scene.add(makeAcacia(x, z)));
}