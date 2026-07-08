import * as THREE from 'three';

export class ParticleSystem {
  constructor(scene) {
    this.scene = scene;
    this.bursts = [];
  }

  spawnBurst(pos, color) {
    const count = 18;
    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);
    const velocities = [];
    for (let i = 0; i < count; i++) {
      positions[i * 3] = pos.x;
      positions[i * 3 + 1] = pos.y + 0.4;
      positions[i * 3 + 2] = pos.z;
      velocities.push(new THREE.Vector3(
        (Math.random() - 0.5) * 3, Math.random() * 3 + 1, (Math.random() - 0.5) * 3
      ));
    }
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const mat = new THREE.PointsMaterial({ color, size: 0.12, transparent: true, opacity: 1 });
    const pts = new THREE.Points(geo, mat);
    this.scene.add(pts);
    this.bursts.push({ pts, velocities, life: 1.0 });
  }

  // simple custom physics: gravity + velocity integration per particle
  update(dt) {
    for (let i = this.bursts.length - 1; i >= 0; i--) {
      const b = this.bursts[i];
      const pos = b.pts.geometry.attributes.position;
      for (let j = 0; j < b.velocities.length; j++) {
        b.velocities[j].y -= 4 * dt; // gravity
        pos.array[j * 3] += b.velocities[j].x * dt;
        pos.array[j * 3 + 1] += b.velocities[j].y * dt;
        pos.array[j * 3 + 2] += b.velocities[j].z * dt;
      }
      pos.needsUpdate = true;
      b.life -= dt * 0.7;
      b.pts.material.opacity = Math.max(b.life, 0);
      if (b.life <= 0) {
        this.scene.remove(b.pts);
        b.pts.geometry.dispose();
        b.pts.material.dispose();
        this.bursts.splice(i, 1);
      }
    }
  }
}
