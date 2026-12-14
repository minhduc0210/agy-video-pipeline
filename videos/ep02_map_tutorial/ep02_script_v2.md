# EP02 Script V2 — Recreating 10M-View Viral Map Shorts for $0 (Google Antigravity)
Channel: Pip's AI Tips
Target Length: ~5m 45s – 6m 15s (~850 words at ~145 WPM)

---

## 01 // HOOK & PROOF (0:00 – 0:42)
[SHOT 1: Scrolling @MAPFUSIONYT Shorts tab, clicking the 10M-view Short]
This simple Short has nearly 10 million views.
And it is not a lucky one-off—this entire channel is packed with million-view map animations using the exact same format.
Normally, to make videos like this, you have to buy After Effects, drop hundreds of dollars on a plugin like GEOlayers, and spend hours keyframing camera paths and borders by hand.
I wanted to see if I could recreate this entire style without touching After Effects at all—100% in code, completely free.

[SHOT 2: 9-second Side-by-Side Split Screen — Original Short vs. Our Antigravity Final Demo (best matching segment: Iran -> Portugal -> Kazakhstan)]
Here is what it looks like side by side.
Same satellite Earth, same whip-pan transitions, same punchy flag transformations—zero paid plugins.
In the next five minutes, I am going to show you the exact step-by-step workflow inside Google Antigravity so you can run this yourself.

---

## 02 // ONE-FILE SETUP: WATCH THE AGENT BUILD THE STACK (0:42 – 1:45)
[SHOT 3: Opening clean folder in Google Antigravity, dragging `map_animation_skill.md` into chat, hitting Send -> Agent auto-installs HyperFrames, ytb-research-skills, yt-dlp, ffmpeg & runs health check]
No fake UI mockups here—this is the real screen recording of how it runs from scratch.
Instead of manually installing five different tools or writing a massive messy prompt, I packed the entire playbook into one skill file.
All I do is drop `map_animation_skill.md` into Google Antigravity and hit send.

Right now, the agent is automatically installing everything it needs and running a self-check in the terminal.
And here is why this beats the traditional After Effects route:
First, it costs zero dollars. Paid map plugins lock you into subscriptions just to render 3D satellite zoom-ins. Here, the agent wires up open-source satellite tiles and real-world country boundaries automatically.
Second, you never have to touch a timeline keyframe. If you want to change a country, zoom in closer, or speed up a cut, you just type it in plain English.
You can grab this exact skill file for free in my Notion guide linked in the description.

---

## 03 // ITERATING IN PUBLIC: URL ANALYSIS -> AUTO FLAGS -> BUG FIXES (1:45 – 3:55)
[SHOT 4: Agent finishes setup and asks Option A (paste Short URL) vs. Option B (original idea) -> User pastes @MAPFUSIONYT Short URL -> Agent runs ytb-research-skills + yt-dlp/ffmpeg to break down timestamps & countries]
Once the health check passes, the agent gives you two choices:
You can either pitch a brand-new map idea from scratch, or paste the link to a viral Short you want to reverse-engineer.
I pasted the 10-million-view Short directly into the chat.
Because the skill installed `ytb-research-skills` along with `yt-dlp` and `ffmpeg`, the agent actually downloads the video, extracts the frames, and breaks down the exact pacing, camera moves, and country list for us.

[SHOT 5: Agent auto-downloads country SVG flags from `hampusborgos/country-flags` -> Builds V1 -> Previewing V1 with the Tiling & Double-Border Bug]
Even better: instead of hunting for flags one by one or letting AI draw ugly fake flags, the skill automatically pulls official country flags straight from an open-source GitHub flag repository.
Now, let’s be 100% honest—AI still does not nail complex map animations on the first try.
Here is the real bug you will run into on version one:
By default, map engines tile image patterns like wallpaper. So instead of one clean flag centered on Kazakhstan, it repeated the flag ten times across the border—and left an ugly double outline around the edges.

[SHOT 6: Prompting Antigravity to switch to Single-Flag Canvas Clipping, zoom tighter, pan Portuguese Empire, and add Aura-Farming flash + screen shake -> Previewing Final V2]
This is where iterating in small steps pays off.
I told Antigravity to switch to a single HTML canvas overlay that clips exactly one flag to the center of each country, remove the extra border layers, zoom the camera in much tighter, and pan across the Portuguese Empire from South America all the way to Asia.
Finally, I asked it to add a quick white flash and screen-shake impact every time a country transforms into an empire—giving it that high-energy aura-farming punch.
And after those targeted fixes, here is the final result.

[SHOT 7: 8-second Fullscreen Preview of Final V2 with subtle corner disclaimer]
Quick disclaimer: this demo is purely for educational and workflow purposes. Some historical borders and crests shown here have not been fact-checked, so if you publish in the history niche, always verify your maps first.

---

## 04 // THE MONETIZATION REALITY CHECK (3:55 – 4:50)
[SHOT 8: Split graphic — Fast Aura-Farming Short (4s/country, Music-only) vs. Slow Mini-Doc Short (1 country/45s, Narrated)]
Now, stop right here before you export this and rush to upload it to YouTube.
Look at the original viral Short: every country only gets four to five seconds on screen with fast cuts and trending music.
That format is incredible for getting millions of views and building an audience fast—but there is a catch.
If you launch a brand-new channel uploading *only* silent, music-only map edits, YouTube’s review team can easily flag it as reused or low-effort content when you apply for monetization.

You cannot just cram a voiceover on top of a four-second aura-farming edit—it would sound rushed and ruin the vibe.
Instead, use this exact same code template in two ways:
Use the fast music-only version to pull in viral traffic, and when you want safe, monetizable videos, simply tell Antigravity to slow the pacing down to one empire per 45-second Short and add a tight documentary voiceover.
If you do go the narrated route, I left my recommended ElevenLabs voice preset inside the Notion guide below.

---

## 05 // HONEST COMPARISON: ORIGINAL VS. CODE (4:50 – 5:30)
[SHOT 9: Side-by-Side Comparison Card — Original After Effects vs. Antigravity Code]
Let’s put both videos side by side and be 100% honest.
Is our code-generated version as razor-sharp as a manually keyframed After Effects edit? Not yet.
To push it to a true 10 out of 10, you will still want to tweak camera curves, sync cuts to the exact drum beat, and double-check your historical borders.
But look at the trade-off:
Zero dollars for the entire map engine, and you can iterate on borders, flags, and camera angles in minutes just by typing what to fix.

---

## 06 // OUTRO & CTA (5:30 – 5:55)
[SHOT 10: Notion Guide preview scroll + Comment & Subscribe CTA]
That is the complete workflow—taking a 10-million-view format and rebuilding it for free inside Google Antigravity.
Grab the all-in-one `map_animation_skill.md` file, the starter prompt, and the ElevenLabs voice preset inside my free Notion guide linked in the description.
Drop a comment telling me which viral channel you want me to reverse-engineer next, hit subscribe, and I will see you in the next breakdown.