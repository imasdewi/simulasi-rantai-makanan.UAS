import * as THREE from 'three';
import { createGrassPatchMesh } from '../entities/grass.js';
import { createRabbitMesh } from '../entities/rabbit.js';
import { createWolfMesh } from '../entities/wolf.js';

const WORLD_RADIUS = 10;

export class WorldManager {
  constructor(scene) {
    this.scene = scene;
    this.worldRadius = WORLD_RADIUS;
    this.grass = [];
    this.herbivores = [];
    this.carnivores = [];
    this.eatenCount = 0;
  }

  randPos() {
    const a = Math.random() * Math.PI * 2, r = Math.random() * this.worldRadius;
    return new THREE.Vector3(Math.cos(a) * r, 0, Math.sin(a) * r);
  }

  spawnGrass(n) {
    for (let i = 0; i < n; i++) {
      const mesh = createGrassPatchMesh();
      mesh.position.copy(this.randPos());
      this.scene.add(mesh);
      this.grass.push({ mesh, alive: true, respawnT: 0 });
    }
  }

  spawnHerbivores(n) {
    for (let i = 0; i < n; i++) {
      const mesh = createRabbitMesh();
      mesh.position.copy(this.randPos());
      this.scene.add(mesh);
      this.herbivores.push({
        mesh, alive: true, type: 'herb', name: 'Kelinci', trophic: 'Herbivora',
        vel: new THREE.Vector3(), wanderT: Math.random() * 2, speed: 2.2
      });
    }
  }

  spawnCarnivores(n) {
    for (let i = 0; i < n; i++) {
      const mesh = createWolfMesh();
      mesh.position.copy(this.randPos());
      this.scene.add(mesh);
      this.carnivores.push({
        mesh, alive: true, type: 'carn', name: 'Serigala', trophic: 'Karnivora',
        vel: new THREE.Vector3(), wanderT: Math.random() * 2, speed: 2.8
      });
    }
  }

  clear() {
    [...this.grass].forEach(g => this.scene.remove(g.mesh));
    [...this.herbivores].forEach(h => this.scene.remove(h.mesh));
    [...this.carnivores].forEach(c => this.scene.remove(c.mesh));
    this.grass = [];
    this.herbivores = [];
    this.carnivores = [];
    this.eatenCount = 0;
  }

  reset({ herbCount, carnCount, grassCount = 30 }) {
    this.clear();
    this.spawnGrass(grassCount);
    this.spawnHerbivores(herbCount);
    this.spawnCarnivores(carnCount);
  }
}