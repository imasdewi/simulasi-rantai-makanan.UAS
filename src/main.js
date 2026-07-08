import * as THREE from 'three';
import './style.css';

import { createSceneCore } from './core/scene.js';
import { setupLighting } from './core/lighting.js';
import { setupSky } from './core/sky.js';
import { createGround } from './world/ground.js';
import { scatterTrees } from './world/trees.js';
import { ParticleSystem } from './systems/particles.js';
import { updateHerbivores, updateCarnivores, updateGrassRespawn } from './systems/ai.js';
import { WorldManager } from './systems/worldManager.js';
import { setupControlPanel, updateStatsPanel, setupInfoRaycaster } from './ui/gui.js';

/* 1. Core scene / camera / renderer */
const { scene, camera, renderer, controls } = createSceneCore();

/* 2. Environment */
setupSky(scene);
setupLighting(scene);
scene.add(createGround());
scatterTrees(scene);

/* 3. Systems */
const particles = new ParticleSystem(scene);
const world = new WorldManager(scene);

/* 4. UI wiring */
let simSpeed = 1.0;
let paused = false;

const { getInitialCounts } = setupControlPanel({
  onSpeedChange: (val) => { simSpeed = val; },
  onPauseToggle: (val) => { paused = val; },
  onReset: (counts) => world.reset(counts),
});

setupInfoRaycaster({
  camera, renderer,
  getTargets: () => [
    ...world.grass.filter(g => g.alive).map(g => ({ obj: g.mesh, type: 'grass', name: 'Rumput' })),
    ...world.herbivores.map(h => ({ obj: h.mesh, type: 'herb', name: h.name })),
    ...world.carnivores.map(c => ({ obj: c.mesh, type: 'carn', name: c.name })),
  ]
});

/* 5. Initial spawn */
world.reset(getInitialCounts());

/* 6. Main loop */
const clock = new THREE.Clock();

function animate() {
  requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), 0.05) * (paused ? 0 : simSpeed);

  if (dt > 0) {
    updateHerbivores(dt, {
      herbivores: world.herbivores,
      grass: world.grass,
      carnivores: world.carnivores,
      worldRadius: world.worldRadius,
      particles
    });

    const { survivors, eatenThisFrame } = updateCarnivores(dt, {
      herbivores: world.herbivores,
      carnivores: world.carnivores,
      worldRadius: world.worldRadius,
      particles
    });
    world.herbivores = survivors;
    world.eatenCount += eatenThisFrame;

    updateGrassRespawn(dt, world.grass);
    particles.update(dt);
  }

  updateStatsPanel({
    grassAlive: world.grass.filter(g => g.alive).length,
    herbCount: world.herbivores.length,
    carnCount: world.carnivores.length,
    eatenCount: world.eatenCount,
  });

  controls.update();
  renderer.render(scene, camera);
}

animate();
