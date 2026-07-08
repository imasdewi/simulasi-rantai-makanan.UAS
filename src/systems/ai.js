import * as THREE from 'three';

export function wanderDir(entity) {
  entity.wanderT -= 0.016;
  if (entity.wanderT <= 0) {
    entity.wanderT = 1 + Math.random() * 2;
    const a = Math.random() * Math.PI * 2;
    entity.vel.set(Math.cos(a), 0, Math.sin(a)).multiplyScalar(entity.speed * 0.5);
  }
}

function clampToWorld(mesh, worldRadius) {
  mesh.position.x = THREE.MathUtils.clamp(mesh.position.x, -worldRadius, worldRadius);
  mesh.position.z = THREE.MathUtils.clamp(mesh.position.z, -worldRadius, worldRadius);
}

// Herbivora: seek rumput terdekat, flee dari karnivora terdekat, else wander
export function updateHerbivores(dt, { herbivores, grass, carnivores, worldRadius, particles }) {
  for (const h of herbivores) {
    if (!h.alive) continue;

    let nearestGrass = null, ngDist = Infinity;
    for (const g of grass) {
      if (!g.alive) continue;
      const d = h.mesh.position.distanceTo(g.mesh.position);
      if (d < ngDist) { ngDist = d; nearestGrass = g; }
    }

    let nearestPred = null, npDist = Infinity;
    for (const c of carnivores) {
      if (!c.alive) continue;
      const d = h.mesh.position.distanceTo(c.mesh.position);
      if (d < npDist) { npDist = d; nearestPred = c; }
    }

    if (nearestPred && npDist < 5) {
      const dir = new THREE.Vector3().subVectors(h.mesh.position, nearestPred.mesh.position).normalize();
      h.vel.copy(dir.multiplyScalar(h.speed * 1.6));
    } else if (nearestGrass && ngDist > 0.6) {
      const dir = new THREE.Vector3().subVectors(nearestGrass.mesh.position, h.mesh.position).normalize();
      h.vel.copy(dir.multiplyScalar(h.speed));
    } else if (nearestGrass && ngDist <= 0.6) {
      nearestGrass.alive = false;
      nearestGrass.mesh.visible = false;
      nearestGrass.respawnT = 8 + Math.random() * 6;
      particles.spawnBurst(nearestGrass.mesh.position, 0x8fd17a);
      h.vel.set(0, 0, 0);
    } else {
      wanderDir(h);
    }

    h.mesh.position.addScaledVector(h.vel, dt);
    clampToWorld(h.mesh, worldRadius);
    if (h.vel.lengthSq() > 0.001) h.mesh.rotation.y = Math.atan2(h.vel.x, h.vel.z);
  }
}

// Karnivora: chase herbivora terdekat dalam radius deteksi, else wander
// mengembalikan array herbivora baru (setelah predasi dihapus) + jumlah predasi baru
export function updateCarnivores(dt, { herbivores, carnivores, worldRadius, particles }) {
  let survivors = herbivores;
  let eatenThisFrame = 0;

  for (const c of carnivores) {
    if (!c.alive) continue;

    let nearestPrey = null, npDist = Infinity;
    for (const h of survivors) {
      if (!h.alive) continue;
      const d = c.mesh.position.distanceTo(h.mesh.position);
      if (d < npDist) { npDist = d; nearestPrey = h; }
    }

    if (nearestPrey && npDist < 10 && npDist > 0.7) {
      const dir = new THREE.Vector3().subVectors(nearestPrey.mesh.position, c.mesh.position).normalize();
      c.vel.copy(dir.multiplyScalar(c.speed));
    } else if (nearestPrey && npDist <= 0.7) {
      nearestPrey.alive = false;
      nearestPrey.mesh.visible = false;
      particles.scene.remove(nearestPrey.mesh);
      survivors = survivors.filter(h => h !== nearestPrey);
      eatenThisFrame++;
      particles.spawnBurst(c.mesh.position, 0xd1495b);
      c.vel.set(0, 0, 0);
    } else {
      wanderDir(c);
    }

    c.mesh.position.addScaledVector(c.vel, dt);
    clampToWorld(c.mesh, worldRadius);
    if (c.vel.lengthSq() > 0.001) c.mesh.rotation.y = Math.atan2(c.vel.x, c.vel.z);
  }

  return { survivors, eatenThisFrame };
}

export function updateGrassRespawn(dt, grass) {
  for (const g of grass) {
    if (g.alive) {
      if (g.mesh.scale.x < 1) {
        g.mesh.scale.multiplyScalar(1 + dt * 1.5);
        if (g.mesh.scale.x > 1) g.mesh.scale.set(1, 1, 1);
      }
      continue;
    }
    g.respawnT -= dt;
    if (g.respawnT <= 0) {
      g.alive = true;
      g.mesh.visible = true;
      g.mesh.scale.set(0.1, 0.1, 0.1);
    }
  }
}
