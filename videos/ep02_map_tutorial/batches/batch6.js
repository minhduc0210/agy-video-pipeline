// Batch 6: Side-by-Side Comparison & Outro (58.28s)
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
        startOffset: 0.85
      })
    : function () {};

  gsap.set("#compare-stage", { xPercent: -50, yPercent: -50, scale: 0.94, opacity: 0 });
  gsap.set("#disclaimer-pill", { xPercent: -50, y: 14 });
  gsap.set("#verdict-pill", { xPercent: -50, y: -12 });
  gsap.set("#outro-card", { xPercent: -50, yPercent: -50, scale: 0.92 });
  gsap.set(".trade-card", { x: 40 });

  const tl = gsap.timeline({
    paused: true,
    onUpdate: function () {
      const t = tl.time();
      if (typeof window.drawAntigravityBg === "function") {
        window.drawAntigravityBg(t + 170.66);
      }
      updatePip(t);
    }
  });

  // 0.00s - 16.98s: Side-by-Side + Persistent Disclaimer
  tl.to("#compare-stage", { opacity: 1, scale: 1, duration: 0.6, ease: "power3.out" }, 0.0)
    .to("#pip-mascot", { opacity: 1, duration: 0.5 }, 0.2)
    .to("#disclaimer-pill", { opacity: 1, y: 0, duration: 0.45, ease: "back.out(1.5)" }, 0.3);

  // 17.23s - 30.83s: Honest Verdict Pill
  tl.to("#verdict-pill", { opacity: 1, y: 0, duration: 0.45, ease: "back.out(1.5)" }, 17.5);

  // 31.08s - 41.95s: Trade-off Summary (slide compare left + 3 trade cards right)
  tl.to("#verdict-pill", { opacity: 0, duration: 0.3 }, 30.8)
    .to("#compare-stage", { x: -340, scale: 0.72, duration: 0.75, ease: "power3.inOut" }, 31.0)
    .to("#trade-1", { opacity: 1, x: 0, duration: 0.45, ease: "back.out(1.4)" }, 32.2)
    .to("#trade-2", { opacity: 1, x: 0, duration: 0.45, ease: "back.out(1.4)" }, 34.4)
    .to("#trade-3", { opacity: 1, x: 0, duration: 0.45, ease: "back.out(1.4)" }, 36.8);

  // 42.20s - 58.28s: Outro & CTA
  tl.to(["#compare-stage", "#tradeoff-panel"], { opacity: 0, duration: 0.4, ease: "power2.in" }, 42.0)
    .to("#outro-card", { opacity: 1, scale: 1, duration: 0.6, ease: "back.out(1.4)" }, 42.5)
    .to(["#outro-card", "#pip-mascot", "#disclaimer-pill"], { opacity: 0, duration: 0.5 }, 57.7);

  tl.seek(0);
  window.__timelines["main"] = tl;
})();
