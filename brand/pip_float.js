/**
 * Zero-Gravity Floating Astronaut Algorithm for Pip Mascot
 * - C1-continuous rounded-rectangle perimeter track (zero corner jumping/snapping)
 * - Slow, weightless momentum drift + multi-harmonic bobbing (deterministic for HyperFrames t)
 * - Stays strictly in the outer margins around the central content
 */
(function (global) {
  // Smooth rounded-rectangle perimeter point for s in [0, 1)
  function roundedRectPerimeter(s, left, top, width, height, radius) {
    s = ((s % 1) + 1) % 1;
    const r = Math.min(radius, width * 0.5, height * 0.5);
    const straightW = Math.max(0, width - 2 * r);
    const straightH = Math.max(0, height - 2 * r);
    const arcLen = 0.5 * Math.PI * r;
    const total = 2 * (straightW + straightH) + 4 * arcLen;
    let d = s * total;

    // 1. Top edge (left -> right)
    if (d < straightW) return { x: left + r + d, y: top };
    d -= straightW;
    // 2. Top-right arc
    if (d < arcLen) {
      const a = -Math.PI / 2 + (d / arcLen) * (Math.PI / 2);
      return { x: left + width - r + Math.cos(a) * r, y: top + r + Math.sin(a) * r };
    }
    d -= arcLen;
    // 3. Right edge (top -> bottom)
    if (d < straightH) return { x: left + width, y: top + r + d };
    d -= straightH;
    // 4. Bottom-right arc
    if (d < arcLen) {
      const a = (d / arcLen) * (Math.PI / 2);
      return { x: left + width - r + Math.cos(a) * r, y: top + height - r + Math.sin(a) * r };
    }
    d -= arcLen;
    // 5. Bottom edge (right -> left)
    if (d < straightW) return { x: left + width - r - d, y: top + height };
    d -= straightW;
    // 6. Bottom-left arc
    if (d < arcLen) {
      const a = Math.PI / 2 + (d / arcLen) * (Math.PI / 2);
      return { x: left + r + Math.cos(a) * r, y: top + height - r + Math.sin(a) * r };
    }
    d -= arcLen;
    // 7. Left edge (bottom -> top)
    if (d < straightH) return { x: left, y: top + height - r - d };
    d -= straightH;
    // 8. Top-left arc
    const a = Math.PI + (d / arcLen) * (Math.PI / 2);
    return { x: left + r + Math.cos(a) * r, y: top + r + Math.sin(a) * r };
  }

  global.createPipFloater = function (selector, options) {
    const opts = Object.assign({
      width: 1920,
      height: 1080,
      pipSize: 112,
      marginX: 28,
      marginY: 24,
      cornerRadius: 90,
      orbitSpeed: 0.011, // ~90s per full slow zero-g orbit
      startOffset: 0.72  // start on left edge
    }, options || {});

    const el = typeof selector === "string" ? document.querySelector(selector) : selector;
    if (!el) return function () {};

    if (typeof gsap !== "undefined") {
      gsap.set(el, { left: 0, top: 0, bottom: "auto", right: "auto", xPercent: 0, yPercent: 0 });
    }

    const trackLeft = opts.marginX;
    const trackTop = opts.marginY;
    const trackW = opts.width - opts.pipSize - opts.marginX * 2;
    const trackH = opts.height - opts.pipSize - opts.marginY * 2;

    return function updatePipFloat(t) {
      // Slow weightless drift with gentle organic speed variations & soft reversals
      const s =
        opts.startOffset +
        t * opts.orbitSpeed +
        0.032 * Math.sin(t * 0.13) +
        0.018 * Math.sin(t * 0.29 + 1.4);

      const base = roundedRectPerimeter(s, trackLeft, trackTop, trackW, trackH, opts.cornerRadius);

      // Gentle zero-gravity sine-wave bobbing (micro-drift)
      const bobX = Math.sin(t * 0.55) * 10 + Math.cos(t * 0.31 + 0.8) * 6;
      const bobY = Math.cos(t * 0.48) * 12 + Math.sin(t * 0.27 + 1.9) * 6;

      const x = Math.max(8, Math.min(opts.width - opts.pipSize - 8, base.x + bobX));
      const y = Math.max(8, Math.min(opts.height - opts.pipSize - 8, base.y + bobY));

      // Slow angular momentum tilt + subtle weightless breathing
      const rot = Math.sin(t * 0.38) * 7 + Math.cos(t * 0.19 + 1.1) * 4;
      const sc = 1 + Math.sin(t * 0.62) * 0.03;

      if (typeof gsap !== "undefined") {
        gsap.set(el, { x: x, y: y, rotation: rot, scale: sc });
      } else {
        el.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${rot}deg) scale(${sc})`;
      }
    };
  };
})(window);
