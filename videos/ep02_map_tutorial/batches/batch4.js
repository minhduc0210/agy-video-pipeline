// Batch 4: Reality Check — Bug 1 (Glitching Basemap) (49.98s)
window.__timelines = window.__timelines || {};

(function () {
  lucide.createIcons();

  const bgCanvas = document.getElementById("bg-canvas");
  if (typeof initAntigravityBg === "function" && bgCanvas) {
    initAntigravityBg(bgCanvas);
  }

  const updatePip = typeof createPipFloater === "function"
    ? createPipFloater("#pip-mascot", {
        pipSize: 112,
        marginX: 28,
        marginY: 22,
        cornerRadius: 90,
        orbitSpeed: 0.011,
        startOffset: 0.36
      })
    : function () {};

  gsap.set("#intro-card", { xPercent: -50, yPercent: -50, scale: 0.92 });
  gsap.set("#stage-window", { xPercent: -50, yPercent: -50, opacity: 0, scale: 0.92 });
  gsap.set("#prompt-callout", { xPercent: -50, y: 14 });
  gsap.set("#bug-pill", { y: -12 });
  gsap.set("#speed-hud", { y: -10 });
  gsap.set(".diag-card", { x: 40 });
  // Pre-center the right-side 9:16 Draft 1 preview inside the viewport
  gsap.set("#clip03", { transformOrigin: "91.5% 57%", scale: 1.85, x: -630, y: -55 });

  const tl = gsap.timeline({
    paused: true,
    onUpdate: function () {
      const t = tl.time();
      if (typeof window.drawAntigravityBg === "function") {
        window.drawAntigravityBg(t + 78.15);
      }
      updatePip(t);
    }
  });

  // 0.00s - 5.20s: Reality Check Intro Card + Pip
  tl.to("#intro-card", { opacity: 1, scale: 1, duration: 0.5, ease: "back.out(1.4)" }, 0.0)
    .to("#pip-mascot", { opacity: 1, duration: 0.5 }, 0.2)
    .to("#intro-card", { opacity: 0, scale: 0.94, duration: 0.3, ease: "power2.in" }, 4.95);

  // 5.20s - 13.50s: "Take a look at Draft One..." -> Glitching map plays from its very first second, dead-center!
  tl.to("#stage-window", { opacity: 1, scale: 1, duration: 0.4, ease: "power3.out" }, 5.2)
    .to("#bug-pill", { opacity: 1, y: 0, duration: 0.35, ease: "back.out(1.6)" }, 5.5);

  // 13.50s - 25.05s: Switch to clip04 + zoom into plain-English prompt
  tl.to("#bug-pill", { opacity: 0, duration: 0.25 }, 13.2)
    .to("#clip03", { opacity: 0, duration: 0.25 }, 13.25)
    .to("#clip04", { opacity: 1, duration: 0.3 }, 13.5)
    .to("#clip04", { scale: 1.42, transformOrigin: "28% 22%", duration: 1.0, ease: "power2.inOut" }, 14.5)
    .to("#prompt-callout", { opacity: 1, y: 0, duration: 0.45, ease: "back.out(1.5)" }, 16.5);

  // 25.05s - 38.28s: Root Cause Diagnosis (split-screen left + Root Cause card right)
  tl.to("#prompt-callout", { opacity: 0, y: 12, duration: 0.3 }, 24.8)
    .to("#clip04", { scale: 1, transformOrigin: "50% 50%", duration: 0.6, ease: "power2.out" }, 25.0)
    .to("#stage-window", { x: -330, scale: 0.58, duration: 0.75, ease: "power3.inOut" }, 25.1)
    .to("#speed-hud", { opacity: 1, y: 0, duration: 0.4 }, 25.5)
    .to("#cause-card", { opacity: 1, x: 0, duration: 0.5, ease: "back.out(1.4)" }, 26.2);

  // 38.28s - 49.98s: Autonomous Fix (bake-map.mjs 1,341 frames)
  tl.to("#fix-card", { opacity: 1, x: 0, duration: 0.5, ease: "back.out(1.4)" }, 38.5)
    .to(["#stage-window", "#diag-panel", "#speed-hud", "#pip-mascot"], { opacity: 0, duration: 0.45 }, 49.45);

  tl.seek(0);
  window.__timelines["main"] = tl;
})();
