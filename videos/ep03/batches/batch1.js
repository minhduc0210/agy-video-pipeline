// EP03 Batch 1 Template — Loose-Coupled Batch Module
window.__timelines = window.__timelines || {};

(function () {
  if (typeof lucide !== "undefined") lucide.createIcons();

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
        startOffset: 0.72
      })
    : function () {};

  const BG_OFFSET = 0; // Update per batch for continuous background across batches

  const tl = gsap.timeline({
    paused: true,
    onUpdate: function () {
      const t = tl.time();
      if (typeof window.drawAntigravityBg === "function") {
        window.drawAntigravityBg(t + BG_OFFSET);
      }
      updatePip(t);
    }
  });

  // Add Batch 1 animations here
  tl.to("#pip-mascot", { opacity: 1, duration: 0.5 }, 0.2);

  tl.seek(0);
  window.__timelines["main"] = tl;
})();
