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
      if (t < 42.5) {
        updatePip(t);
      }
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

  // 42.20s - 58.28s: Outro & CTA (Pip flies to center & grows, Comment pop, Subscribe click + pink fireworks -> grey)
  tl.to(["#compare-stage", "#tradeoff-panel"], { opacity: 0, duration: 0.4, ease: "power2.in" }, 42.0)
    .to("#outro-card", { opacity: 1, scale: 1, y: 80, duration: 0.6, ease: "back.out(1.4)" }, 42.5)
    .to("#pip-mascot", { x: 0, y: 0, left: 960, top: 200, xPercent: -50, yPercent: -50, scale: 1.9, rotation: 0, opacity: 1, duration: 0.9, ease: "power3.out" }, 42.5)
    // Gentle sway before CTA (43.5s -> 49.8s)
    .to("#pip-mascot", { rotation: 5, duration: 1.0, repeat: 5, yoyo: true, ease: "sine.inOut" }, 43.5)
    // Single white cursor clicks Comment (~49.4s -> 50.0s)
    .to("#cursor-cta", { opacity: 1, left: 115, top: 26, duration: 0.55, ease: "power2.inOut" }, 49.4)
    .to("#cta-comment", { scale: 0.94, duration: 0.08 }, 49.95)
    .to("#cta-comment", { scale: 1.08, borderColor: "#00A896", backgroundColor: "#F0FDFA", color: "#00A896", duration: 0.25, ease: "back.out(2)" }, 50.05)
    .to("#comment-pop", { opacity: 1, scale: 1, y: 4, duration: 0.3, ease: "back.out(2)" }, 50.15)
    .to("#comment-pop .typing-dot", { y: -5, duration: 0.28, stagger: 0.1, repeat: 7, yoyo: true, ease: "sine.inOut" }, 50.3)
    .to("#cta-comment", { scale: 1, duration: 0.25 }, 51.8)
    // Pip excited bounce + ★ ★ expression during CTAs (50.0s -> 56.5s)
    .set("#pip-excited-eyes", { opacity: 1 }, 50.0)
    .to("#pip-mascot", { y: -26, rotation: 0, duration: 0.35, repeat: 15, yoyo: true, ease: "power1.inOut" }, 50.0)
    // Same white cursor glides to Subscribe (~53.6s -> 55.6s)
    .to("#cursor-cta", { left: 465, top: 26, duration: 0.75, ease: "power2.inOut" }, 53.6)
    .to("#cta-sub", { scale: 0.92, duration: 0.08 }, 54.45)
    .to("#cta-sub", { scale: 1.06, backgroundColor: "#EC4899", color: "#FFFFFF", duration: 0.15 }, 54.55)
    .set("#sub-fw", { opacity: 1 }, 54.55)
    .to("#sub-fw .fw-star", { opacity: 1, scale: 1.35, duration: 0.25, stagger: 0.03 }, 54.55)
    .to("#sub-fw .fw-star", { opacity: 0, scale: 0.4, duration: 0.3 }, 55.0)
    .to("#cta-sub", { scale: 1, backgroundColor: "#F1F5F9", color: "#0F172A", duration: 0.25 }, 55.4)
    .set("#sub-text", { textContent: "Subscribed" }, 55.4)
    .to("#cursor-cta", { opacity: 0, duration: 0.25 }, 55.6)
    .to(["#outro-card", "#pip-mascot", "#disclaimer-pill"], { opacity: 0, duration: 0.5 }, 57.7);

  tl.seek(0);
  window.__timelines["main"] = tl;
})();
