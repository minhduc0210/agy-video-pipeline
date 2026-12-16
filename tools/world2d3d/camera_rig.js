/**
 * Pip's AI Tips — 2D-in-3D Core Engine: camera_rig.js
 * Deterministic camera rig (eased moves, handheld drift, impact kicks) & cel-shading lights.
 */
(function (global) {
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const lerp = (a, b, k) => a + (b - a) * k;
  const easeInOutCubic = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

  function setupToonLights(scene, opts) {
    const o = Object.assign({
      ambient: 0.72,
      keyColor: 0xfff5e4,
      keyIntensity: 1.25,
      keyPos: [6, 10, 8],
      fillColor: 0x93c5fd,
      fillIntensity: 0.55,
      fillPos: [-6, 5, 4]
    }, opts || {});

    const amb = new THREE.AmbientLight(0xffffff, o.ambient);
    const key = new THREE.DirectionalLight(o.keyColor, o.keyIntensity);
    key.position.set(o.keyPos[0], o.keyPos[1], o.keyPos[2]);
    const fill = new THREE.DirectionalLight(o.fillColor, o.fillIntensity);
    fill.position.set(o.fillPos[0], o.fillPos[1], o.fillPos[2]);
    scene.add(amb, key, fill);
    return { amb, key, fill };
  }

  function updateCameraRig(camera, t, cfg) {
    const k = easeInOutCubic(clamp((t - cfg.t0) / Math.max(0.001, cfg.t1 - cfg.t0)));
    const px = lerp(cfg.from[0], cfg.to[0], k);
    const py = lerp(cfg.from[1], cfg.to[1], k);
    const pz = lerp(cfg.from[2], cfg.to[2], k);

    const lx = lerp(cfg.lookFrom[0], cfg.lookTo[0], k);
    const ly = lerp(cfg.lookFrom[1], cfg.lookTo[1], k);
    const lz = lerp(cfg.lookFrom[2], cfg.lookTo[2], k);

    const hand = (cfg.hand !== undefined ? cfg.hand : 0.25) * 0.025;
    let kick = 0;
    if (cfg.kicks) {
      for (const kt of cfg.kicks) {
        if (t >= kt) kick += Math.exp(-(t - kt) * 7.5);
      }
    }
    const sx = Math.sin(t * 58) * kick * 0.04;
    const sy = Math.cos(t * 49) * kick * 0.04;

    camera.position.set(
      px + Math.sin(t * 1.6) * hand + sx,
      py + Math.cos(t * 2.1) * hand + sy,
      pz + Math.sin(t * 1.2) * hand
    );
    camera.fov = (cfg.fov || 58) - Math.min(kick, 1.2) * 5;
    camera.updateProjectionMatrix();
    camera.lookAt(lx, ly, lz);
  }

  global.WorldRig = {
    clamp,
    lerp,
    easeInOutCubic,
    setupToonLights,
    updateCameraRig
  };
})(window);
