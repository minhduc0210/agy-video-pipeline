/**
 * Pip's AI Tips — 2D-in-3D Core Engine: puppet2d.js
 * Refactored pure-JS 2D articulated cartoon puppet rendered to an upright Three.js billboard.
 * 100% deterministic with timeline time `t` for HyperFrames preview & headless render.
 */
(function (global) {
  const INK = "#0b0d1a";

  function drawPuppetCanvas(ctx, W, H, look, p) {
    ctx.clearRect(0, 0, W, H);
    ctx.save();

    const S = W / 400;
    const cx = W / 2;
    const feetY = H * 0.98;
    const t = p.t || 0;
    const nerv = p.nerv || 0;
    const sq = p.squash || 0;
    const tilt = p.tilt || 0;

    if (p.flip) {
      ctx.translate(W, 0);
      ctx.scale(-1, 1);
    }

    // Nervous jitter + squash/stretch anchored at feet
    const jx = nerv > 0.4 ? Math.sin(t * 28) * 1.8 * S * nerv : 0;
    ctx.translate(cx + jx, feetY);
    ctx.rotate(tilt);
    ctx.scale(1 - sq * 0.45, 1 + sq);
    ctx.translate(-cx, -feetY);

    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.strokeStyle = INK;

    const walk = p.walk;
    const amp = p.speed || 0;
    const moving = walk !== undefined && amp > 0;
    const breath = Math.sin(t * 2.4) * 0.014;
    const hunch = p.hunch || 0;

    const bodyTopBase = H * 0.47;
    const bodyH = H * 0.27 * (1 + breath);
    const bodyW = W * 0.46;
    const bob = moving ? Math.abs(Math.sin(walk)) * 9 * S * amp : 0;
    const bodyTop = bodyTopBase - bob + hunch * 8 * S;
    const shoe = look.shoe || INK;

    // 1. Legs & Shoes
    for (const s of [-1, 1]) {
      const ph = moving ? Math.sin(walk + (s > 0 ? Math.PI : 0)) : 0;
      const lift = moving ? Math.max(0, Math.cos(walk + (s > 0 ? Math.PI : 0))) : 0;
      const sw = moving ? ph * 42 * S * amp : s * 12 * S + (p.air ? s * 14 * S : 0);
      const x0 = cx + s * 24 * S;
      const y0 = bodyTop + bodyH - 8 * S;
      const fy = feetY - 12 * S - (moving ? lift * 14 * S * amp : 0) - (p.air || 0) * 18 * S;

      ctx.lineWidth = 10 * S;
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.quadraticCurveTo(x0 + sw * 0.25, (y0 + fy) / 2, x0 + sw, fy);
      ctx.stroke();

      ctx.fillStyle = shoe;
      ctx.lineWidth = 5 * S;
      ctx.beginPath();
      ctx.ellipse(x0 + sw + 9 * S, fy + 6 * S, 20 * S, 10 * S, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    // 2. Articulated Arms
    const mode = p.arms || "down";
    const ak = p.armK !== undefined ? p.armK : 1;
    const hr = W * 0.275;
    const hyBase = bodyTop - hr * 0.5;
    const hxBase = cx + hunch * 12 * S;

    for (const s of [-1, 1]) {
      const swing = moving ? Math.sin(walk + (s > 0 ? 0 : Math.PI)) * 28 * S * amp : 0;
      const sx = cx + s * bodyW * 0.46;
      const sy = bodyTop + bodyH * 0.22;
      let ex = sx + s * 36 * S;
      let ey = bodyTop + bodyH * 0.84 + swing * 0.3;
      let bend = 12 * S;

      const lerpArm = (tx, ty) => {
        ex = ex + (tx - ex) * ak;
        ey = ey + (ty - ey) * ak;
      };
      if (mode === "up") lerpArm(sx + s * 22 * S, sy - 115 * S);
      if (mode === "head") { lerpArm(hxBase + s * hr * 0.96, hyBase + hr * 0.05); bend = 38 * S; }
      if (mode === "chest") lerpArm(cx + s * 16 * S, bodyTop + bodyH * 0.4);
      if (mode === "hold") lerpArm(cx + s * 32 * S, bodyTop + bodyH * 0.52);
      if (mode === "shrug") lerpArm(sx + s * 50 * S, sy + 22 * S);
      if (mode === "point" && s > 0) lerpArm(sx + 115 * S, sy - 14 * S);

      const tremble = nerv ? Math.sin(t * 32 + s) * 4.5 * S * nerv : 0;
      ex += tremble;
      ey += tremble * 0.6;

      ctx.lineWidth = 9 * S;
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.quadraticCurveTo((sx + ex) / 2 + s * bend, (sy + ey) / 2 + 10 * S, ex, ey);
      ctx.stroke();

      ctx.fillStyle = INK;
      ctx.beginPath();
      ctx.arc(ex, ey, 12.5 * S, 0, Math.PI * 2);
      ctx.fill();
    }

    // 3. Torso (Bean shape with cel-shading & outfit details)
    const traceTorso = () => {
      ctx.beginPath();
      ctx.moveTo(cx - bodyW / 2, bodyTop + 26 * S);
      ctx.quadraticCurveTo(cx - bodyW / 2 - 10 * S, bodyTop + bodyH * 0.9, cx, bodyTop + bodyH);
      ctx.quadraticCurveTo(cx + bodyW / 2 + 10 * S, bodyTop + bodyH * 0.9, cx + bodyW / 2, bodyTop + 26 * S);
      ctx.quadraticCurveTo(cx, bodyTop - 16 * S, cx - bodyW / 2, bodyTop + 26 * S);
    };

    ctx.lineWidth = 10 * S;
    ctx.fillStyle = look.body || "#3b82f6";
    traceTorso();
    ctx.fill();

    ctx.save();
    traceTorso();
    ctx.clip();
    const outfit = look.outfit || "hoodie";
    ctx.lineWidth = 5 * S;
    if (outfit === "hoodie") {
      ctx.fillStyle = "rgba(0,0,0,0.18)";
      ctx.beginPath();
      ctx.ellipse(cx, bodyTop + 8 * S, 44 * S, 16 * S, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 4 * S;
      ctx.beginPath();
      ctx.moveTo(cx - 12 * S, bodyTop + 18 * S); ctx.lineTo(cx - 12 * S, bodyTop + 68 * S);
      ctx.moveTo(cx + 12 * S, bodyTop + 18 * S); ctx.lineTo(cx + 12 * S, bodyTop + 68 * S);
      ctx.stroke();
    } else if (outfit === "suit") {
      ctx.fillStyle = look.shirt || "#f8fafc";
      ctx.beginPath();
      ctx.moveTo(cx - 28 * S, bodyTop - 4 * S);
      ctx.lineTo(cx + 28 * S, bodyTop - 4 * S);
      ctx.lineTo(cx, bodyTop + bodyH * 0.62);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      if (look.tie) {
        ctx.fillStyle = look.tie;
        ctx.beginPath();
        ctx.moveTo(cx, bodyTop + 8 * S);
        ctx.lineTo(cx + 12 * S, bodyTop + 34 * S);
        ctx.lineTo(cx, bodyTop + bodyH * 0.72);
        ctx.lineTo(cx - 12 * S, bodyTop + 34 * S);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
    }
    // Side cel-shadow gradient
    const g = ctx.createLinearGradient(cx - bodyW / 2, 0, cx + bodyW / 2, 0);
    g.addColorStop(0, "rgba(255,255,255,0.12)");
    g.addColorStop(0.58, "rgba(0,0,0,0)");
    g.addColorStop(1, "rgba(0,0,25,0.32)");
    ctx.fillStyle = g;
    ctx.fillRect(cx - bodyW, bodyTop - 20, bodyW * 2, bodyH + 40);
    ctx.restore();

    ctx.strokeStyle = INK;
    ctx.lineWidth = 10 * S;
    traceTorso();
    ctx.stroke();

    // 4. Head + Hair + Rim Highlight
    const hy = hyBase + Math.sin(t * 2.4) * 1.6 * S + (moving ? Math.sin(walk * 2) * 3 * S * amp : 0);
    const hx = hxBase;
    const hc = look.hairColor || "#18181b";
    const hair = look.hair || "short";

    ctx.lineWidth = 10 * S;
    ctx.fillStyle = look.skin || "#fef3c7";
    ctx.beginPath();
    ctx.arc(hx, hy, hr, 0, Math.PI * 2);
    ctx.fill();

    // Subtle shading on right of head
    ctx.save();
    ctx.beginPath();
    ctx.arc(hx, hy, hr, 0, Math.PI * 2);
    ctx.clip();
    const hg = ctx.createRadialGradient(hx - hr * 0.35, hy - hr * 0.35, hr * 0.1, hx, hy, hr * 1.15);
    hg.addColorStop(0, "rgba(255,255,255,0.18)");
    hg.addColorStop(0.65, "rgba(0,0,0,0)");
    hg.addColorStop(1, "rgba(0,0,25,0.22)");
    ctx.fillStyle = hg;
    ctx.fillRect(hx - hr, hy - hr, hr * 2, hr * 2);

    // Hair cap
    if (hair === "short") {
      ctx.fillStyle = hc;
      ctx.beginPath();
      ctx.arc(hx, hy - hr * 0.18, hr * 1.02, Math.PI * 1.08, Math.PI * 1.92);
      ctx.quadraticCurveTo(hx, hy - hr * 0.12, hx - hr * 0.96, hy - hr * 0.35);
      ctx.fill();
    }
    ctx.restore();

    ctx.strokeStyle = INK;
    ctx.lineWidth = 10 * S;
    ctx.beginPath();
    ctx.arc(hx, hy, hr, 0, Math.PI * 2);
    ctx.stroke();

    if (hair === "tuft") {
      ctx.fillStyle = hc;
      ctx.beginPath();
      ctx.moveTo(hx - 24 * S, hy - hr + 6 * S);
      ctx.quadraticCurveTo(hx, hy - hr - 38 * S, hx + 28 * S, hy - hr + 8 * S);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }

    // 5. Expressive Eyes, Brows & Mouth
    const lookX = (p.lookX || 0) * 10 * S;
    const mood = p.mood || "neutral";
    const eyeY = hy + 2 * S;
    const blink = Math.sin(t * 1.3) > 0.985 && mood !== "shock";

    for (const s of [-1, 1]) {
      const ex = hx + s * 34 * S + lookX * 0.4;
      if (blink) {
        ctx.lineWidth = 6 * S;
        ctx.beginPath();
        ctx.moveTo(ex - 14 * S, eyeY);
        ctx.lineTo(ex + 14 * S, eyeY);
        ctx.stroke();
      } else {
        ctx.fillStyle = "#ffffff";
        ctx.lineWidth = 5 * S;
        const er = mood === "shock" ? 21 * S : 16 * S;
        ctx.beginPath();
        ctx.arc(ex, eyeY, er, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = INK;
        const pr = mood === "shock" ? 6 * S : 8 * S;
        ctx.beginPath();
        ctx.arc(ex + lookX * 0.45, eyeY, pr, 0, Math.PI * 2);
        ctx.fill();
      }

      // Brows
      ctx.lineWidth = 6 * S;
      ctx.beginPath();
      if (mood === "angry") {
        ctx.moveTo(ex - s * 18 * S, eyeY - 26 * S);
        ctx.lineTo(ex + s * 14 * S, eyeY - 16 * S);
      } else if (mood === "worry" || mood === "shock") {
        ctx.moveTo(ex - s * 16 * S, eyeY - 20 * S);
        ctx.lineTo(ex + s * 14 * S, eyeY - 30 * S);
      } else {
        ctx.moveTo(ex - 14 * S, eyeY - 24 * S);
        ctx.lineTo(ex + 14 * S, eyeY - 24 * S);
      }
      ctx.stroke();
    }

    // Glasses
    if (look.glasses) {
      ctx.lineWidth = 5 * S;
      ctx.strokeStyle = INK;
      ctx.beginPath();
      ctx.arc(hx - 34 * S + lookX * 0.4, eyeY, 22 * S, 0, Math.PI * 2);
      ctx.moveTo(hx - 12 * S + lookX * 0.4, eyeY);
      ctx.lineTo(hx + 12 * S + lookX * 0.4, eyeY);
      ctx.moveTo(hx + 56 * S + lookX * 0.4, eyeY);
      ctx.arc(hx + 34 * S + lookX * 0.4, eyeY, 22 * S, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Mouth
    const my = hy + 42 * S;
    ctx.lineWidth = 6 * S;
    ctx.strokeStyle = INK;
    if (mood === "shock") {
      ctx.fillStyle = "#450a0a";
      ctx.beginPath();
      ctx.ellipse(hx + lookX * 0.3, my + 4 * S, 16 * S, 22 * S, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else if (mood === "smile" || mood === "grin") {
      ctx.beginPath();
      ctx.arc(hx + lookX * 0.3, my - 6 * S, 22 * S, 0.15 * Math.PI, 0.85 * Math.PI);
      ctx.stroke();
    } else if (mood === "worry" || mood === "angry") {
      ctx.beginPath();
      ctx.arc(hx + lookX * 0.3, my + 18 * S, 18 * S, 1.15 * Math.PI, 1.85 * Math.PI);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.moveTo(hx - 16 * S + lookX * 0.3, my);
      ctx.lineTo(hx + 16 * S + lookX * 0.3, my);
      ctx.stroke();
    }

    // Sweat drop
    if (p.sweat && p.sweat > 0.1) {
      const syDrop = hy - 34 * S + ((t * 45) % 24) * S;
      ctx.fillStyle = "#38bdf8";
      ctx.lineWidth = 3 * S;
      ctx.beginPath();
      ctx.moveTo(hx + hr * 0.72, syDrop);
      ctx.quadraticCurveTo(hx + hr * 0.84, syDrop + 18 * S, hx + hr * 0.72, syDrop + 22 * S);
      ctx.quadraticCurveTo(hx + hr * 0.60, syDrop + 18 * S, hx + hr * 0.72, syDrop);
      ctx.fill();
      ctx.stroke();
    }

    ctx.restore();
  }

  /**
   * Creates an upright yaw-only Three.js Puppet Actor + soft floor contact shadow.
   */
  global.createPuppetActor = function (scene, look, height) {
    const W = 512, H = 768;
    const cv = document.createElement("canvas");
    cv.width = W;
    cv.height = H;
    const ctx = cv.getContext("2d");

    const tex = new THREE.CanvasTexture(cv);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;

    const planeW = (height * W) / H;
    const mesh = new THREE.Mesh(
      new THREE.PlaneGeometry(planeW, height),
      new THREE.MeshBasicMaterial({ map: tex, transparent: true, alphaTest: 0.02, side: THREE.DoubleSide })
    );
    mesh.position.y = height * 0.48;

    const group = new THREE.Group();
    group.add(mesh);

    // Soft radial contact shadow on floor
    const shCv = document.createElement("canvas");
    shCv.width = shCv.height = 128;
    const shCtx = shCv.getContext("2d");
    const rg = shCtx.createRadialGradient(64, 64, 4, 64, 64, 60);
    rg.addColorStop(0, "rgba(0,0,0,0.45)");
    rg.addColorStop(1, "rgba(0,0,0,0)");
    shCtx.fillStyle = rg;
    shCtx.fillRect(0, 0, 128, 128);
    const shadow = new THREE.Mesh(
      new THREE.PlaneGeometry(height * 0.55, height * 0.34),
      new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(shCv), transparent: true, depthWrite: false })
    );
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.y = 0.02;

    const root = new THREE.Group();
    root.add(group, shadow);
    scene.add(root);

    return {
      root,
      group,
      shadow,
      update(camera, pos, pose) {
        root.position.set(pos[0], 0, pos[2]);
        group.position.y = pos[1];
        shadow.scale.setScalar(Math.max(0.45, 1 - pos[1] * 0.35));
        // Upright yaw-only billboarding toward camera
        group.rotation.y = Math.atan2(camera.position.x - pos[0], camera.position.z - pos[2]);
        drawPuppetCanvas(ctx, W, H, look, pose || { t: 0 });
        tex.needsUpdate = true;
      }
    };
  };
})(window);
