import * as THREE from 'three';

const descMap = {
  grass: 'Rumput adalah produsen: mengubah energi matahari menjadi energi kimia lewat fotosintesis, menjadi dasar seluruh rantai makanan.',
  herb: 'Kelinci adalah konsumen tingkat 1 (herbivora): memakan produsen (rumput) untuk energi, dan menjadi mangsa bagi karnivora.',
  carn: 'Serigala adalah konsumen tingkat 2 (karnivora): predator puncak yang mengontrol populasi herbivora di ekosistem ini.'
};

export function setupControlPanel({ onSpeedChange, onPauseToggle, onReset }) {
  const speedEl = document.getElementById('speed');
  const vSpeed = document.getElementById('v-speed');
  const herbCountEl = document.getElementById('herbCount');
  const vHerb = document.getElementById('v-herb');
  const carnCountEl = document.getElementById('carnCount');
  const vCarn = document.getElementById('v-carn');
  const btnPause = document.getElementById('btn-pause');
  const btnReset = document.getElementById('btn-reset');

  speedEl.addEventListener('input', () => {
    const val = parseFloat(speedEl.value);
    vSpeed.textContent = val.toFixed(1) + 'x';
    onSpeedChange(val);
  });
  herbCountEl.addEventListener('input', () => { vHerb.textContent = herbCountEl.value; });
  carnCountEl.addEventListener('input', () => { vCarn.textContent = carnCountEl.value; });

  let paused = false;
  btnPause.addEventListener('click', () => {
    paused = !paused;
    btnPause.textContent = paused ? 'Lanjut' : 'Jeda';
    onPauseToggle(paused);
  });

  btnReset.addEventListener('click', () => {
    onReset({
      herbCount: parseInt(herbCountEl.value),
      carnCount: parseInt(carnCountEl.value)
    });
  });

  return {
    getInitialCounts: () => ({
      herbCount: parseInt(herbCountEl.value),
      carnCount: parseInt(carnCountEl.value)
    })
  };
}

export function updateStatsPanel({ grassAlive, herbCount, carnCount, eatenCount }) {
  document.getElementById('s-grass').textContent = grassAlive;
  document.getElementById('s-herb').textContent = herbCount;
  document.getElementById('s-carn').textContent = carnCount;
  document.getElementById('s-eaten').textContent = eatenCount;
}

export function setupInfoRaycaster({ camera, renderer, getTargets }) {
  const raycaster = new THREE.Raycaster();
  const mouse = new THREE.Vector2();
  const infoPanel = document.getElementById('info-panel');
  const infoName = document.getElementById('info-name');
  const infoRole = document.getElementById('info-role');
  const infoDesc = document.getElementById('info-desc');

  renderer.domElement.addEventListener('click', (e) => {
    mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
    mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
    raycaster.setFromCamera(mouse, camera);

    const targets = getTargets();
    let hit = null, hitDist = Infinity;
    for (const t of targets) {
      const intersects = raycaster.intersectObject(t.obj, true);
      if (intersects.length && intersects[0].distance < hitDist) {
        hitDist = intersects[0].distance;
        hit = t;
      }
    }
    if (hit) {
      infoPanel.style.display = 'block';
      infoName.textContent = hit.name;
      infoRole.textContent =
        hit.type === 'grass' ? 'Produsen'
        : hit.type === 'herb' ? 'Konsumen I (Herbivora)'
        : 'Konsumen II (Karnivora)';
      infoDesc.textContent = descMap[hit.type];
    }
  });
}
