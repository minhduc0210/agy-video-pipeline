// Batch 1: Hook, Antigravity Rise & Proof Teaser (66.92s)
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

  gsap.set(["#yt-stage", "#then-stage", "#now-stage", "#teaser-stage"], { xPercent: -50, yPercent: -50, opacity: 0, scale: 0.94 });
  gsap.set(".old-cost-card", { y: 24, opacity: 0 });
  gsap.set("#roadmap-panel", { x: 40, opacity: 0 });

  const tl = gsap.timeline({
    paused: true,
    onUpdate: function () {
      const t = tl.time();
      if (typeof window.drawAntigravityBg === "function") {
        window.drawAntigravityBg(t);
      }
      updatePip(t);
    }
  });

  // 0.00s - 12.15s: Single continuous 1x screen recording + snappy floating callout pills & red rings
  tl.to("#yt-stage", { opacity: 1, scale: 1, duration: 0.45, ease: "power3.out" }, 0.0)
    .to("#pip-mascot", { opacity: 1, duration: 0.45 }, 0.15)
    .to("#yt-badge", { opacity: 1, scale: 1, duration: 0.4, ease: "back.out(1.6)" }, 0.8)
    .to("#yt-pill-1", { opacity: 1, y: 0, duration: 0.4, ease: "back.out(1.6)" }, 1.5)
    .to("#yt-pill-3", { opacity: 1, scale: 1, duration: 0.4, ease: "back.out(1.8)" }, 7.8)
    .set("#yt-red-rings", { opacity: 1 }, 8.4)
    .to("#ring-13m", { attr: { "stroke-dashoffset": 0 }, duration: 0.55, ease: "power2.out" }, 8.45)
    .to("#ring-99m", { attr: { "stroke-dashoffset": 0 }, duration: 0.55, ease: "power2.out" }, 8.85)
    .to("#yt-stage", { opacity: 0, scale: 0.96, duration: 0.35, ease: "power2.in" }, 12.0);

  // 12.30s - 31.80s: "Then" — Live cost counter + Claude/ChatGPT vs Gemini
  tl.to("#then-stage", { opacity: 1, scale: 1, duration: 0.45, ease: "power3.out" }, 12.3)
    .to("#cost-1", { opacity: 1, y: 0, duration: 0.35, ease: "back.out(1.4)" }, 13.0)
    .to("#cost-2", { opacity: 1, y: 0, duration: 0.35, ease: "back.out(1.4)" }, 15.2)
    .to("#cost-3", { opacity: 1, y: 0, duration: 0.35, ease: "back.out(1.4)" }, 17.8)
    .to({ val: 0 }, {
      val: 523,
      duration: 5.5,
      ease: "power2.out",
      onUpdate: function () {
        document.getElementById("cost-counter").textContent = "-$" + Math.round(this.targets()[0].val);
      }
    }, 13.0)
    .to("#burn-bar", { width: "4%", duration: 4.5, ease: "power2.inOut" }, 14.5)
    .to("#limit-badge", { opacity: 1, scale: 1.05, duration: 0.3, ease: "back.out(1.7)" }, 19.0)
    .to("#then-kings", { opacity: 1, y: 0, duration: 0.45, ease: "power2.out" }, 22.3)
    .set("#pip-skeptical-eyes", { opacity: 1 }, 22.4)
    .to("#then-stage", { opacity: 0, scale: 0.96, duration: 0.35, ease: "power2.in" }, 31.6);

  // 31.95s - 45.20s: "Now" — Antigravity + Gemini Multi-File Engine & 12% Token Burn
  tl.set("#pip-skeptical-eyes", { opacity: 0 }, 31.95)
    .set("#pip-excited-eyes", { opacity: 1 }, 31.95)
    .to("#now-stage", { opacity: 1, scale: 1, duration: 0.5, ease: "back.out(1.4)" }, 32.0)
    .to("#mf-1", { opacity: 1, duration: 0.3 }, 34.5)
    .to("#mf-2", { opacity: 1, duration: 0.3 }, 36.0)
    .to("#mf-3", { opacity: 1, duration: 0.3 }, 37.5)
    .to("#bar-3", { width: "12%", duration: 1.2, ease: "power2.out" }, 39.0)
    .to("#now-stage", { opacity: 0, scale: 0.96, duration: 0.35, ease: "power2.in" }, 45.0);

  // 45.35s - 66.92s: Side-by-Side Teaser + 4-Step Roadmap
  tl.set("#pip-excited-eyes", { opacity: 0 }, 45.3)
    .to("#teaser-stage", { opacity: 1, scale: 1, duration: 0.5, ease: "power3.out" }, 45.35)
    .to("#teaser-stage", { x: -310, scale: 0.78, duration: 0.7, ease: "power3.inOut" }, 57.2)
    .to("#roadmap-panel", { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, 57.5)
    .to("#rm-1", { opacity: 1, x: 0, duration: 0.3 }, 58.2)
    .to("#rm-2", { opacity: 1, x: 0, duration: 0.3 }, 59.6)
    .to("#rm-3", { opacity: 1, x: 0, duration: 0.3 }, 61.0)
    .to("#rm-4", { opacity: 1, x: 0, duration: 0.3 }, 62.6)
    .to(["#teaser-stage", "#roadmap-panel", "#pip-mascot"], { opacity: 0, duration: 0.4 }, 66.5);

  tl.seek(0);
  window.__timelines["main"] = tl;
})();
