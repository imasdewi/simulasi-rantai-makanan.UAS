import * as THREE from 'three';

export function createGrassPatchMesh() {
  const g = new THREE.Group();
  const bladeMat = new THREE.MeshStandardMaterial({ color: 0x6f9c4a });
  for (let i = 0; i < 6; i++) {
    const blade = new THREE.Mesh(
      new THREE.ConeGeometry(0.06, 0.5 + Math.random() * 0.4, 4),
      bladeMat
    );
    blade.position.set((Math.random() - 0.5) * 0.5, 0.25, (Math.random() - 0.5) * 0.5);
    blade.rotation.z = (Math.random() - 0.5) * 0.3;
    blade.castShadow = true;
    g.add(blade);
  }
  return g;
}
