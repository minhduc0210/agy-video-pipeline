// Batch 5: Reality Check — Bug 2 (Flags Stuck) & V2 Preview (42.53s)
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
        startOffset: 0.58
      })
    : function () {};

  gsap.set("#stage-window", { xPercent: -50, yPercent: -50 });
  gsap.set("#prompt-callout", { xPercent: -50, y: 14 });
  gsap.set(".viewport-pill", { y: -12 });
  gsap.set("#speed-hud", { y: -10 });
  gsap.set("#diff-card", { x: 40 });
  gsap.set("#rebake-pill", { y: 16 });
  // Pre-center the right-side 9:16 V2 preview inside the viewport
  gsap.set("#clip05b", { transformOrigin: "91.5% 57%", scale: 1.85, x: -630, y: -55 });
  gsap.set("#clip05p", { transformOrigin: "45% 92%", scale: 1.55, x: 0, y: 0 });

  const tl = gsap.timeline({
    paused: true,
    onUpdate: function () {
      const t = tl.time();
      if (typeof window.drawAntigravityBg === "function") {
        window.drawAntigravityBg(t + 128.13);
      }
      updatePip(t);
    }
  });

  // 0.00s - 4.18s: Map is rock-solid (zoom onto right-side preview)
  tl.fromTo("#stage-window",
    { scale: 0.92, opacity: 0 },
    { scale: 1, opacity: 1, duration: 0.45, ease: "power3.out" }, 0.0)
    .to("#pip-mascot", { opacity: 1, duration: 0.5 }, 0.2)
    .to("#clip05a", { transformOrigin: "91.5% 57%", scale: 1.85, x: -630, y: -55, duration: 0.8, ease: "power2.inOut" }, 0.4)
    .to("#ok-pill", { opacity: 1, y: 0, duration: 0.35, ease: "back.out(1.6)" }, 0.6);

  // 4.43s - 16.75s: Bug 2 spotted on demo -> then switch to clip05p (typing prompt) at 13.4s
  tl.to("#ok-pill", { opacity: 0, duration: 0.25 }, 4.3)
    .to("#bug2-pill", { opacity: 1, y: 0, duration: 0.35, ease: "back.out(1.6)" }, 4.6)
    .to("#clip05a", { opacity: 0, duration: 0.2 }, 13.2)
    .to("#clip05p", { opacity: 1, duration: 0.2 }, 13.4)
    .to("#prompt-callout", { opacity: 1, y: 0, duration: 0.4, ease: "back.out(1.5)" }, 13.7);

  // 17.00s - 34.50s: 1-line GSAP fix + 20x re-bake
  tl.to(["#bug2-pill", "#prompt-callout"], { opacity: 0, duration: 0.25 }, 16.8)
    .to("#clip05p", { scale: 1, transformOrigin: "50% 50%", duration: 0.6, ease: "power2.out" }, 17.0)
    .to("#stage-window", { x: -330, scale: 0.58, duration: 0.75, ease: "power3.inOut" }, 17.1)
    .to("#speed-hud", { opacity: 1, y: 0, duration: 0.35 }, 17.5)
    .to("#diff-card", { opacity: 1, x: 0, duration: 0.5, ease: "back.out(1.4)" }, 18.2)
    .to("#rebake-pill", { opacity: 1, y: 0, duration: 0.45, ease: "back.out(1.5)" }, 30.1);

  // 34.50s - 42.53s: Big Payoff — Zoom dead-center onto V2 Preview on the right!
  tl.to(["#diff-panel", "#speed-hud"], { opacity: 0, duration: 0.3 }, 34.1)
    .to("#stage-window", { x: 0, scale: 1, duration: 0.6, ease: "power3.inOut" }, 34.3)
    .to("#clip05p", { opacity: 0, duration: 0.25 }, 34.3)
    .to("#clip05b", { opacity: 1, duration: 0.3 }, 34.5)
    .to("#v2-pill", { opacity: 1, y: 0, duration: 0.4, ease: "back.out(1.6)" }, 35.0)
    .to(["#stage-window", "#v2-pill", "#pip-mascot"], { opacity: 0, duration: 0.45 }, 42.0);

  tl.seek(0);
  window.__timelines["main"] = tl;
})();
