// Batch 3: Building Draft 1 (20.75s)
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
        startOffset: 0.12
      })
    : function () {};

  gsap.set("#stage-window", { xPercent: -50, yPercent: -50 });
  gsap.set("#confirm-pill", { xPercent: -50, y: 12 });
  gsap.set("#pipeline-hud", { xPercent: -50, y: 18 });
  gsap.set("#speed-hud", { y: -10 });
  gsap.set(".setting-card", { x: 40 });

  function setPipeState(step) {
    for (let i = 1; i <= 4; i++) {
      const el = document.getElementById("pipe-" + i);
      if (!el) continue;
      el.classList.remove("active", "done");
      if (i < step) el.classList.add("done");
      else if (i === step) el.classList.add("active");
    }
  }

  const tl = gsap.timeline({
    paused: true,
    onUpdate: function () {
      const t = tl.time();
      if (typeof window.drawAntigravityBg === "function") {
        window.drawAntigravityBg(t + 57.4);
      }
      updatePip(t);
    }
  });

  // 0.00s - 8.10s: Confirm settings (window slides left, 3 setting cards pop in on right)
  tl.fromTo("#stage-window",
    { scale: 0.92, opacity: 0 },
    { scale: 1, opacity: 1, duration: 0.45, ease: "power3.out" }, 0.0)
    .to("#pip-mascot", { opacity: 1, duration: 0.5 }, 0.2)
    .to("#stage-window", { x: -320, scale: 0.62, duration: 0.7, ease: "power3.inOut" }, 0.6)
    .to("#set-1", { opacity: 1, x: 0, duration: 0.4, ease: "back.out(1.4)" }, 2.4)
    .to("#set-2", { opacity: 1, x: 0, duration: 0.4, ease: "back.out(1.4)" }, 4.2)
    .to("#set-3", { opacity: 1, x: 0, duration: 0.4, ease: "back.out(1.4)" }, 6.0);

  // 8.35s - 11.25s: Confirm & zoom into chat
  tl.to("#settings-panel", { opacity: 0, duration: 0.3, ease: "power2.in" }, 8.1)
    .to("#stage-window", { x: 0, scale: 1, duration: 0.6, ease: "power3.inOut" }, 8.3)
    .to("#clip02", { scale: 1.55, transformOrigin: "50% 84%", duration: 0.75, ease: "power2.inOut" }, 8.5)
    .to("#confirm-pill", { opacity: 1, y: 0, duration: 0.35, ease: "back.out(1.6)" }, 8.9);

  // 11.50s - 20.75s: 8x Build Pipeline (Wikimedia Flags -> GSAP Timeline -> Layout Check -> Render Draft 1)
  tl.to("#confirm-pill", { opacity: 0, duration: 0.25 }, 11.2)
    .to("#clip02", { scale: 1.12, transformOrigin: "50% 50%", duration: 0.6, ease: "power2.out" }, 11.3)
    .to("#speed-hud", { opacity: 1, y: 0, duration: 0.35 }, 11.4)
    .to("#pipeline-hud", { opacity: 1, y: 0, duration: 0.45, ease: "back.out(1.5)" }, 11.5)
    .add(() => setPipeState(1), 11.5)
    .add(() => setPipeState(2), 13.8)
    .add(() => setPipeState(3), 16.2)
    .add(() => setPipeState(4), 18.4)
    .to(["#stage-window", "#speed-hud", "#pipeline-hud", "#pip-mascot"], { opacity: 0, duration: 0.4 }, 20.3);

  tl.seek(0);
  window.__timelines["main"] = tl;
})();
