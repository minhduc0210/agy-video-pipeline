window.BATCHES = window.BATCHES || {};
window.BATCHES[1] = {
  start: 0,
  duration: 29.5,
  tag: "● AGY // 01_THE_TRAP",
  mount(container, tl, offset) {
    container.innerHTML = `
      <div id="b1-wrap" style="position:absolute;inset:0;">
        <div id="gen-btn-wrap" style="position:absolute;inset:0;z-index:3;display:flex;align-items:center;justify-content:center;">
          <div id="gen-btn" style="background:#fff;border:5px solid #111827;border-radius:24px;padding:36px 64px;box-shadow:12px 12px 0 #111827;font-family:'Space Grotesk',sans-serif;font-size:52px;font-weight:700;display:flex;align-items:center;gap:20px;">
            <i data-lucide="zap" style="width:48px;height:48px;stroke-width:2.5;color:#F59E0B;"></i> 1-CLICK: 50 AI VIDEOS
          </div>
        </div>
        <svg id="cursor" viewBox="0 0 24 24" style="position:absolute;width:34px;height:34px;z-index:15;pointer-events:none;">
          <path d="M4 2 L4 20 L9 15 L13 22 L16 20.5 L12 13.5 L19 13.5 Z" fill="#FFFFFF" stroke="#111827" stroke-width="2" stroke-linejoin="round"/>
        </svg>

        <div id="yt-stage" style="position:absolute;inset:0;z-index:2;display:flex;align-items:center;justify-content:center;opacity:0;">
          <div class="yt-window" style="width:1560px;height:860px;background:#0F0F0F;color:#F1F1F1;border:4px solid #111827;border-radius:22px;box-shadow:0 32px 70px rgba(17,24,39,0.3),12px 12px 0 #111827;overflow:hidden;display:flex;flex-direction:column;">
            <div style="height:60px;padding:0 24px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #272727;">
              <div style="display:flex;align-items:center;gap:10px;font-family:'Space Grotesk',sans-serif;font-size:24px;font-weight:700;"><span style="background:#FF0000;color:#fff;padding:4px 10px;border-radius:8px;font-size:16px;">▶</span> YouTube</div>
              <div style="width:520px;height:38px;background:#121212;border:1px solid #303030;border-radius:999px;display:flex;align-items:center;justify-content:space-between;padding:0 18px;color:#888;font-size:15px;"><span>Search AI automation tools...</span><i data-lucide="search" style="width:18px;height:18px;"></i></div>
              <div style="display:flex;gap:16px;align-items:center;font-size:14px;"><span style="background:#272727;padding:8px 14px;border-radius:999px;">+ Create</span><div style="width:34px;height:34px;border-radius:50%;background:#00A896;display:flex;align-items:center;justify-content:center;font-weight:700;">P</div></div>
            </div>
            <div style="flex:1;display:grid;grid-template-columns:210px 1fr;">
              <div style="padding:14px;border-right:1px solid #272727;display:flex;flex-direction:column;gap:8px;font-size:15px;color:#AAA;">
                <div style="padding:10px 14px;border-radius:10px;display:flex;align-items:center;gap:12px;background:#272727;color:#FFF;font-weight:600;"><i data-lucide="home" style="width:18px;height:18px;"></i> Home</div>
                <div style="padding:10px 14px;border-radius:10px;display:flex;align-items:center;gap:12px;"><i data-lucide="zap" style="width:18px;height:18px;"></i> Shorts</div>
                <div style="padding:10px 14px;border-radius:10px;display:flex;align-items:center;gap:12px;"><i data-lucide="tv" style="width:18px;height:18px;"></i> Subscriptions</div>
              </div>
              <div style="padding:18px 26px;display:flex;flex-direction:column;gap:18px;">
                <div style="display:flex;gap:10px;align-items:center;">
                  <div style="background:#F1F1F1;color:#0F0F0F;padding:7px 14px;border-radius:8px;font-size:14px;font-weight:600;">All</div>
                  <div style="background:#272727;color:#F1F1F1;padding:7px 14px;border-radius:8px;font-size:14px;">AI</div>
                  <div style="background:#272727;color:#F1F1F1;padding:7px 14px;border-radius:8px;font-size:14px;">Automation</div>
                  <div id="vid-counter" style="margin-left:auto;background:#F59E0B;color:#111827;padding:6px 16px;border-radius:999px;font-family:'Space Grotesk',sans-serif;font-size:16px;font-weight:700;">1 / 50 VIDEOS</div>
                </div>
                <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:20px;">
                  <div class="vid-card" style="position:relative;opacity:0;"><div style="position:relative;height:196px;border-radius:12px;overflow:hidden;"><img src="thumb_stoic.jpg" style="width:100%;height:100%;object-fit:cover;"/><div id="st1" style="position:absolute;top:50%;left:50%;transform:translate(-50%,-50%) rotate(-10deg) scale(1.6);border:4px solid #E11D48;background:rgba(15,15,15,0.92);color:#E11D48;padding:6px 18px;border-radius:10px;font-family:'Space Grotesk',sans-serif;font-size:28px;font-weight:700;opacity:0;">0 VIEWS</div></div><div style="margin-top:8px;font-size:15px;font-weight:600;">10 Stoic Quotes That Will Change Your Life</div></div>
                  <div class="vid-card" style="position:relative;opacity:0;"><div style="position:relative;height:196px;border-radius:12px;overflow:hidden;"><img src="thumb_money.jpg" style="width:100%;height:100%;object-fit:cover;"/><div id="st2" style="position:absolute;top:50%;left:50%;transform:translate(-50%,-50%) rotate(-10deg) scale(1.6);border:4px solid #E11D48;background:rgba(15,15,15,0.92);color:#E11D48;padding:6px 18px;border-radius:10px;font-family:'Space Grotesk',sans-serif;font-size:28px;font-weight:700;opacity:0;">NO REACH</div></div><div style="margin-top:8px;font-size:15px;font-weight:600;">Make $500/Day With This AI Bot</div></div>
                  <div class="vid-card" style="position:relative;opacity:0;"><div style="position:relative;height:196px;border-radius:12px;overflow:hidden;"><img src="thumb_brain.jpg" style="width:100%;height:100%;object-fit:cover;"/><div id="st3" style="position:absolute;top:50%;left:50%;transform:translate(-50%,-50%) rotate(-10deg) scale(1.6);border:4px solid #E11D48;background:rgba(15,15,15,0.92);color:#E11D48;padding:6px 18px;border-radius:10px;font-family:'Space Grotesk',sans-serif;font-size:28px;font-weight:700;opacity:0;">$0 MONEY</div></div><div style="margin-top:8px;font-size:15px;font-weight:600;">This New AI Tool Changes EVERYTHING</div></div>
                  <div class="vid-card" style="opacity:0;"><div style="height:196px;border-radius:12px;overflow:hidden;"><img src="thumb_money.jpg" style="width:100%;height:100%;object-fit:cover;"/></div><div style="margin-top:8px;font-size:15px;font-weight:600;">50 AI Videos a Day = $10,000/Mo?!</div></div>
                  <div class="vid-card" style="opacity:0;"><div style="height:196px;border-radius:12px;overflow:hidden;"><img src="thumb_stoic.jpg" style="width:100%;height:100%;object-fit:cover;"/></div><div style="margin-top:8px;font-size:15px;font-weight:600;">Marcus Aurelius AI Secrets</div></div>
                  <div class="vid-card" style="opacity:0;"><div style="height:196px;border-radius:12px;overflow:hidden;"><img src="thumb_brain.jpg" style="width:100%;height:100%;object-fit:cover;"/></div><div style="margin-top:8px;font-size:15px;font-weight:600;">Automated Channel With 1 Click</div></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div id="rev-card" style="position:absolute;top:110px;right:180px;z-index:4;width:380px;background:#212121;color:#F1F1F1;border:1px solid #3E3E3E;border-radius:14px;padding:22px 24px;box-shadow:0 20px 50px rgba(0,0,0,0.65);opacity:0;">
          <div style="font-size:13px;color:#AAAAAA;font-weight:500;">Estimated revenue · Last 28 days</div>
          <div style="display:flex;align-items:baseline;gap:12px;margin-top:10px;">
            <span id="rev-num" style="font-size:34px;font-weight:700;color:#FFFFFF;letter-spacing:-0.02em;">$1,240.00</span>
            <span style="font-size:14px;font-weight:600;color:#2BA640;">▲ +284%</span>
          </div>
          <svg viewBox="0 0 330 54" width="332" height="54" style="margin-top:12px;">
            <path id="rev-line" d="M 4 46 L 65 42 L 125 36 L 185 28 L 250 14 L 326 6" fill="none" stroke="#2BA640" stroke-width="3" stroke-linecap="round" stroke-dasharray="360" stroke-dashoffset="360"/>
          </svg>
        </div>

        <div id="upload-modal" style="position:absolute;inset:0;z-index:4;background:rgba(0,0,0,0.65);display:flex;align-items:center;justify-content:center;opacity:0;pointer-events:none;">
          <div style="width:820px;height:540px;background:#282828;color:#F1F1F1;border-radius:20px;border:2px solid #3E3E3E;box-shadow:0 30px 80px rgba(0,0,0,0.6);display:flex;flex-direction:column;overflow:hidden;">
            <div style="padding:18px 26px;border-bottom:1px solid #3E3E3E;display:flex;justify-content:space-between;font-size:20px;font-weight:600;"><span>Upload videos</span><i data-lucide="x" style="width:22px;height:22px;"></i></div>
            <div style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;position:relative;">
              <div id="upload-icon-wrap" style="width:110px;height:110px;border-radius:50%;background:#1F1F1F;display:flex;align-items:center;justify-content:center;color:#AAAAAA;position:relative;overflow:visible;">
                <span id="arrow-wrap" style="position:absolute;display:flex;"><i data-lucide="upload" style="width:44px;height:44px;"></i></span>
                <span id="rocket-wrap" style="position:absolute;display:flex;opacity:0;transform:rotate(-45deg);"><i data-lucide="rocket" style="width:52px;height:52px;color:#FFFFFF;"></i></span>
              </div>
              <div style="font-size:18px;font-weight:500;">Drag and drop video files to upload</div>
              <div id="upload-btn" style="background:#F1F1F1;color:#0F0F0F;padding:10px 28px;border-radius:999px;font-weight:700;font-size:16px;">Upload</div>
            </div>
          </div>
        </div>
        <svg id="cursor-upload" viewBox="0 0 24 24" style="position:absolute;width:32px;height:32px;z-index:16;pointer-events:none;opacity:0;">
          <path d="M4 2 L4 20 L9 15 L13 22 L16 20.5 L12 13.5 L19 13.5 Z" fill="#FFFFFF" stroke="#111827" stroke-width="2" stroke-linejoin="round"/>
        </svg>

        <div id="pip-stage" style="position:absolute;inset:0;z-index:3;display:flex;align-items:center;justify-content:center;opacity:0;">
          <div class="neo-card" style="width:860px;text-align:center;position:relative;z-index:2;">
            <div id="pip-pill" class="pill">PIP // AI TIPS</div>
            <h1 id="pip-title" style="font-family:'Space Grotesk',sans-serif;font-size:60px;line-height:1.1;margin-bottom:16px;">No Hype. No Shortcuts.</h1>
            <p id="pip-sub" style="font-size:30px;color:#52525B;font-weight:600;">Breaking down what actually works with AI.</p>
          </div>
          <svg id="pip-bot" viewBox="0 0 260 320" width="280" height="340" style="position:absolute;z-index:3;">
            <ellipse class="bot-shadow" cx="130" cy="285" rx="68" ry="14" fill="#111827" opacity="0.16"/>
            <g class="bot-float">
              <line x1="130" y1="52" x2="130" y2="26" stroke="#111827" stroke-width="6" stroke-linecap="round"/>
              <circle cx="130" cy="20" r="10" fill="#00A896" stroke="#111827" stroke-width="4"/>
              <rect x="34" y="52" width="192" height="172" rx="44" fill="#FFFFFF" stroke="#111827" stroke-width="7"/>
              <rect x="52" y="72" width="156" height="114" rx="28" fill="#111827"/>
              <g id="eyes-happy"><path d="M84 120 Q98 100 112 120" fill="none" stroke="#00A896" stroke-width="7" stroke-linecap="round"/><path d="M148 120 Q162 100 176 120" fill="none" stroke="#00A896" stroke-width="7" stroke-linecap="round"/></g>
              <g id="eyes-think" style="opacity:0;"><text x="98" y="128" text-anchor="middle" font-family="Space Grotesk" font-size="38" font-weight="700" fill="#00A896">?</text><text x="162" y="128" text-anchor="middle" font-family="Space Grotesk" font-size="38" font-weight="700" fill="#00A896">?</text></g>
              <g transform="translate(94, 152)"><rect class="w1" x="0" y="6" width="8" height="14" rx="4" fill="#F4F6F8"/><rect class="w2" x="16" y="2" width="8" height="22" rx="4" fill="#F4F6F8"/><rect class="w3" x="32" y="0" width="8" height="26" rx="4" fill="#00A896"/><rect class="w4" x="48" y="2" width="8" height="22" rx="4" fill="#F4F6F8"/><rect class="w5" x="64" y="6" width="8" height="14" rx="4" fill="#F4F6F8"/></g>
            </g>
          </svg>
        </div>
      </div>
    `;

    tl.fromTo("#cursor", { x: 600, y: 760 }, { x: 1020, y: 550, duration: 1.4, ease: "power2.inOut" }, offset + 0.8);
    tl.to("#gen-btn", { scale: 0.92, duration: 0.1, yoyo: true, repeat: 1 }, offset + 2.35);
    tl.to("#gen-btn-wrap, #cursor", { opacity: 0, scale: 0.85, duration: 0.25 }, offset + 2.55);
    tl.to("#yt-stage", { opacity: 1, duration: 0.35 }, offset + 2.65);
    tl.fromTo(".vid-card", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.3, stagger: 0.22, ease: "back.out(1.4)" }, offset + 2.8);

    const cnt = { n: 1 };
    tl.to(cnt, { n: 50, duration: 4.5, ease: "power1.inOut", onUpdate: () => { const el = document.getElementById("vid-counter"); if (el) el.textContent = Math.round(cnt.n) + " / 50 VIDEOS"; } }, offset + 3.0);

    const rev = { val: 1240 };
    tl.fromTo("#rev-card", { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.35, ease: "power2.out" }, offset + 5.6);
    tl.to(rev, { val: 10420.5, duration: 3.2, ease: "power1.out", onUpdate: () => { const el = document.getElementById("rev-num"); if (el) el.textContent = "$" + rev.val.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }); } }, offset + 5.8);
    tl.to("#rev-line", { strokeDashoffset: 0, duration: 3.0, ease: "power1.out" }, offset + 5.8);
    tl.to("#rev-card", { opacity: 0, y: -12, duration: 0.25 }, offset + 9.5);

    tl.fromTo("#upload-modal", { opacity: 0, scale: 0.92 }, { opacity: 1, scale: 1, duration: 0.3, ease: "back.out(1.4)" }, offset + 9.87);
    tl.fromTo("#cursor-upload", { opacity: 0, x: 760, y: 740 }, { opacity: 1, x: 960, y: 655, duration: 0.7, ease: "power2.inOut" }, offset + 10.3);
    tl.to("#upload-btn", { scale: 0.9, duration: 0.1, yoyo: true, repeat: 1 }, offset + 11.1);
    tl.to("#arrow-wrap", { opacity: 0, scale: 0.5, duration: 0.15 }, offset + 11.25);
    tl.to("#rocket-wrap", { opacity: 1, duration: 0.15 }, offset + 11.25);
    tl.to("#upload-icon-wrap", { backgroundColor: "rgba(31, 31, 31, 0)", duration: 0.25 }, offset + 11.4);
    tl.to("#rocket-wrap", { y: -220, opacity: 0, duration: 0.9, ease: "power2.in" }, offset + 11.5);
    tl.to("#upload-modal, #cursor-upload", { opacity: 0, duration: 0.25 }, offset + 13.6);
    tl.to("#st1", { opacity: 1, scale: 1, duration: 0.22, ease: "back.out(2)" }, offset + 14.1);
    tl.to("#st2", { opacity: 1, scale: 1, duration: 0.22, ease: "back.out(2)" }, offset + 15.5);
    tl.to("#st3", { opacity: 1, scale: 1, duration: 0.22, ease: "back.out(2)" }, offset + 16.8);

    tl.to("#yt-stage", { opacity: 0, y: -30, duration: 0.35 }, offset + 18.0);
    tl.fromTo("#pip-stage", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.5, ease: "sine.out" }, offset + 18.25);
    tl.fromTo("#pip-bot", { x: -640, y: 220, rotation: -5 }, { x: -620, y: -230, rotation: 4, duration: 2.7, ease: "sine.inOut" }, offset + 18.5);
    tl.to("#pip-bot", { x: 620, y: -230, rotation: 6, duration: 2.8, ease: "sine.inOut" }, offset + 21.2);
    tl.to("#pip-bot", { x: 640, y: 220, rotation: -5, duration: 2.8, ease: "sine.inOut" }, offset + 24.0);
    tl.to("#pip-bot", { x: 620, y: -40, rotation: 3, duration: 2.7, ease: "sine.inOut" }, offset + 26.8);
    tl.to("#eyes-happy", { opacity: 0, duration: 0.15 }, offset + 24.55);
    tl.to("#eyes-think", { opacity: 1, duration: 0.15 }, offset + 24.55);
    tl.call(() => {
      const p = document.getElementById("pip-pill");
      if (p) { p.textContent = "NEXT // ALGORITHM"; document.getElementById("pip-title").textContent = "How YouTube Actually Works →"; document.getElementById("pip-sub").textContent = "What those tool sellers never tell you."; }
    }, null, offset + 24.6);

    tl.to("#b1-wrap", { opacity: 0, duration: 0.3 }, offset + 29.2);
  }
};
