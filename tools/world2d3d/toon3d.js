/**
 * Pip's AI Tips — 2D-in-3D Core Engine: toon3d.js
 * Clean cel-shaded 3D primitives with crisp ink outlines & procedural textures for HyperFrames + Three.js.
 */
(function (global) {
  const INK_HEX = 0x0b0d1a;
  const INK_STR = "#0b0d1a";

  let cachedRamp = null;
  function getToonRamp() {
    if (cachedRamp) return cachedRamp;
    const data = new Uint8Array([95, 175, 255]);
    const tex = new THREE.DataTexture(data, 3, 1, THREE.RedFormat);
    tex.minFilter = THREE.NearestFilter;
    tex.magFilter = THREE.NearestFilter;
    tex.needsUpdate = true;
    cachedRamp = tex;
    return tex;
  }

  function createPatternTex(kind, colorA, colorB, rep) {
    const c = document.createElement("canvas");
    c.width = c.height = 256;
    const g = c.getContext("2d");
    g.fillStyle = colorA;
    g.fillRect(0, 0, 256, 256);
    g.strokeStyle = INK_STR;
    g.lineWidth = 4;

    if (kind === "tile") {
      for (let r = 0; r < 4; r++) {
        for (let k = 0; k < 4; k++) {
          g.fillStyle = (r + k) % 2 ? colorA : colorB;
          g.fillRect(k * 64, r * 64, 64, 64);
          g.strokeRect(k * 64, r * 64, 64, 64);
        }
      }
    } else if (kind === "wood") {
      for (let k = 0; k < 4; k++) {
        g.fillStyle = k % 2 ? colorA : colorB;
        g.fillRect(k * 64, 0, 64, 256);
        g.strokeStyle = "rgba(0,0,0,0.16)";
        g.lineWidth = 3;
        for (let y = 12; y < 256; y += 36) {
          g.beginPath();
          g.moveTo(k * 64 + 8, y);
          g.quadraticCurveTo(k * 64 + 32, y - 6, k * 64 + 56, y);
          g.stroke();
        }
        g.strokeStyle = INK_STR;
        g.lineWidth = 4;
        g.beginPath(); g.moveTo(k * 64, 0); g.lineTo(k * 64, 256); g.stroke();
      }
    } else if (kind === "brick") {
      for (let r = 0; r < 4; r++) {
        for (let k = -1; k < 3; k++) {
          g.fillStyle = (r + k) % 2 ? colorA : colorB;
          g.fillRect(k * 128 + (r % 2) * 64, r * 64, 128, 64);
          g.strokeRect(k * 128 + (r % 2) * 64, r * 64, 128, 64);
        }
      }
    }

    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(rep[0], rep[1]);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  function addToonBox(parent, pos, size, color, rot) {
    const g = new THREE.Group();
    g.position.set(pos[0], pos[1], pos[2]);
    if (rot) g.rotation.set(rot[0], rot[1], rot[2]);

    const geo = new THREE.BoxGeometry(size[0], size[1], size[2]);
    const mesh = new THREE.Mesh(geo, new THREE.MeshToonMaterial({ color, gradientMap: getToonRamp() }));
    const edges = new THREE.LineSegments(
      new THREE.EdgesGeometry(geo),
      new THREE.LineBasicMaterial({ color: INK_HEX })
    );
    g.add(mesh, edges);
    parent.add(g);
    return g;
  }

  function addToonCyl(parent, pos, rt, rb, h, color, rot) {
    const g = new THREE.Group();
    g.position.set(pos[0], pos[1], pos[2]);
    if (rot) g.rotation.set(rot[0], rot[1], rot[2]);

    const geo = new THREE.CylinderGeometry(rt, rb, h, 20);
    const mesh = new THREE.Mesh(geo, new THREE.MeshToonMaterial({ color, gradientMap: getToonRamp() }));
    const edges = new THREE.LineSegments(
      new THREE.EdgesGeometry(geo, 32),
      new THREE.LineBasicMaterial({ color: INK_HEX })
    );
    g.add(mesh, edges);
    parent.add(g);
    return g;
  }

  function addToonSphere(parent, pos, r, color) {
    const g = new THREE.Group();
    g.position.set(pos[0], pos[1], pos[2]);

    const mesh = new THREE.Mesh(
      new THREE.SphereGeometry(r, 24, 18),
      new THREE.MeshToonMaterial({ color, gradientMap: getToonRamp() })
    );
    const outline = new THREE.Mesh(
      new THREE.SphereGeometry(r * 1.05, 24, 18),
      new THREE.MeshBasicMaterial({ color: INK_HEX, side: THREE.BackSide })
    );
    g.add(mesh, outline);
    parent.add(g);
    return g;
  }

  function addSurfacePlane(parent, pos, size, kind, colorA, colorB, rep, rot) {
    const tex = createPatternTex(kind, colorA, colorB, rep || [4, 4]);
    const mesh = new THREE.Mesh(
      new THREE.PlaneGeometry(size[0], size[1]),
      new THREE.MeshBasicMaterial({ map: tex })
    );
    mesh.position.set(pos[0], pos[1], pos[2]);
    if (rot) mesh.rotation.set(rot[0], rot[1], rot[2]);
    parent.add(mesh);
    return mesh;
  }

  function createCanvasBoard(parent, pos, size, px, frameColor) {
    const cv = document.createElement("canvas");
    cv.width = px[0];
    cv.height = px[1];
    const ctx = cv.getContext("2d");
    const tex = new THREE.CanvasTexture(cv);
    tex.colorSpace = THREE.SRGBColorSpace;

    const g = new THREE.Group();
    g.position.set(pos[0], pos[1], pos[2]);
    const plane = new THREE.Mesh(
      new THREE.PlaneGeometry(size[0], size[1]),
      new THREE.MeshBasicMaterial({ map: tex, transparent: true })
    );
    g.add(plane);
    if (frameColor) {
      addToonBox(g, [0, 0, -0.04], [size[0] + 0.14, size[1] + 0.14, 0.06], frameColor);
    }
    parent.add(g);
    return {
      group: g,
      redraw(drawFn) {
        drawFn(ctx, px[0], px[1]);
        tex.needsUpdate = true;
      }
    };
  }

  global.Toon3D = {
    INK_HEX,
    INK_STR,
    getToonRamp,
    createPatternTex,
    addToonBox,
    addToonCyl,
    addToonSphere,
    addSurfacePlane,
    createCanvasBoard
  };
})(window);
