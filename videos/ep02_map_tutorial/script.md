# EP02 Script — Recreating 10M-View Viral Map Shorts for $0 (Google Antigravity)
Channel: Pip's AI Tips
Target Length: ~6m 15s – 6m 30s (~930 words at ~148 WPM)

---

## 01 // HOOK & PROOF (0:00 – 0:38)
[SCREEN RECORDING: Scrolling @MAPFUSIONYT Shorts tab, opening the 10M-view Short]
This simple Short has nearly 10 million views.
And it is not a lucky one-off—this entire channel is packed with million-view map animations using the exact same format.
Normally, if you want to make videos like this, you have to buy After Effects, pay hundreds of dollars for a plugin like GEOlayers, and spend hours keyframing camera paths and borders by hand.
I wanted to see if I could recreate this entire style without touching After Effects at all.
I tried a few times, hit a bunch of ugly bugs along the way—and finally got a working version built 100% in code.

[VISUAL: 4-second side-by-side teaser — Original Short vs. Our Antigravity Final Demo]
Here is what it looks like side by side.
In this video, I am going to walk you through the exact step-by-step workflow to build this yourself using Google Antigravity—completely free.

---

## 02 // REAL SETUP & THE $0 TECH STACK (0:38 – 1:55)
[SCREEN RECORDING: Creating project folder in Antigravity, running setup, opening Notion guide & dropping `map_animation_skill.md`]
No fake UI mockups here—I am going to show you the real screen recording of how this actually runs.
First, create a clean project folder in Google Antigravity and install HyperFrames.
HyperFrames is what lets Antigravity preview animations live in your browser and render straight into an MP4 file, without needing Premiere or After Effects.

Now, why does this cost zero dollars instead of three hundred dollars in paid map plugins?
Because under the hood, we combine three completely free open-source tools:
First, MapLibre GL—a free 3D map engine that handles smooth camera fly-throughs and pitch angles.
Second, free ESRI satellite imagery tiles, which give you that sharp, real-world Earth texture from space.
And third, public GeoJSON country boundary files, so the code knows the exact real-world shape of every country on the planet.

Instead of forcing you to write a giant messy prompt to connect all three of those from scratch, I packed the camera rules, map setup, and animation pacing into a single reusable skill file.
I put that exact skill file and the starter prompt inside my free Notion guide linked in the description.
Just download it, drop it into your project folder, and Antigravity immediately knows the whole playbook.

---

## 03 // ITERATING IN PUBLIC: V1 -> BUGS -> FINAL VERSION (1:55 – 3:55)
[SCREEN RECORDING: Typing prompt in Antigravity -> Previewing V1 (solid 3D colored blocks, no flags)]
Once the skill is loaded, I gave Antigravity the reference Short and asked it to recreate the exact pacing—starting from the dark world intro, flying from country to country, and expanding each one into its historical empire.
Now, let’s be completely honest: AI does not nail complex animations on the first try.
Here is version one straight out of the first prompt.
The satellite map looks great, the camera fly-throughs with motion blur work, and the country borders light up right on cue.
But look closely—it is just flat colored blocks. There are no flags, the camera is zoomed out way too far, and it has zero visual punch.

[SCREEN RECORDING: Downloading real PNG flags into `/flags`, asking Antigravity to add flags -> Showing the tiling bug & double-border bug]
Next, I did not let AI draw fake flags in HTML, because historical crests look terrible when generated with basic shapes.
Instead, I grabbed real PNG flags for both the modern countries and historical empires, dropped them into a flags folder, and told Antigravity to map them onto each territory.
And here is the second real bug you will run into if you try this:
By default, map engines tile image patterns like wallpaper. So instead of one clean flag centered on Kazakhstan, it repeated the flag ten times across the border—and left an ugly double outline around the edges.

[SCREEN RECORDING: Prompting Antigravity to fix canvas clipping, fix Khmer/Portuguese territories, zoom in closer, and add screen shake -> Previewing Final V2]
This is where iterating in small steps pays off.
I told Antigravity to switch to a single HTML canvas overlay that clips exactly one flag to the center of each polygon, remove the extra border layers, zoom the camera in much tighter, and fix the empire territories—like panning across the Portuguese Empire from South America all the way over to Asia.
Finally, I asked it to add a quick flash and screen-shake impact every time a country transforms into an empire—giving it that punchy, high-energy feel from the original Short.
And after those few targeted fixes, here is the updated result.

[VISUAL: Fullscreen preview of Final Demo with subtle corner disclaimer]
Quick disclaimer before we move on: this demo is purely for educational and workflow-demonstration purposes. Some of the historical borders and flags shown here have not been fact-checked and may not be 100% historically accurate—so if you publish in the history niche, always verify your maps first.

---

## 04 // THE MONETIZATION TRAP & ELEVENLABS UPGRADE (3:55 – 5:05)
[VISUAL: YouTube Studio Monetization warning card + 3-line mini-documentary formula]
Now, stop right here before you export this and rush to upload it to YouTube.
Look at the original viral Short: it has zero voiceover—just loud trending music and fast cuts.
Here is the problem most beginners miss: if you launch a brand-new channel uploading silent, music-only map edits, YouTube’s review team can easily flag it as reused or low-effort content and reject you from the Partner Program.

The smartest way to use this exact code template is to upgrade it into a 30-to-60-second mini-documentary with original narration.
You only need a tight three-beat script for each country:
Beat one: a surprising hook about the country today.
Beat two: how massive its empire became at its peak.
Beat three: one quick historical twist at the end.

[AUDIO DEMO: 3s music-only -> 6s with deep documentary ElevenLabs voiceover]
Listen to the difference between the silent version and adding a deep documentary voiceover.
That single change transforms a risky music edit into original educational content that YouTube actually rewards.
For historical storytelling like this, flat robotic free voices kill retention in the first three seconds—so I recommend using ElevenLabs.
I put a free trial link along with the exact documentary voice settings I use inside the Notion kit below, so you can test it on your first video without paying upfront.

---

## 05 // HONEST COMPARISON: ORIGINAL VS. CODE (5:05 – 5:50)
[VISUAL: Split-screen — Original 10M-View Short vs. Antigravity Final + ElevenLabs]
Let’s put both videos side by side and be 100% honest about where this stands.
Is our code-generated version as razor-sharp as a manually keyframed After Effects edit? Not yet.
If you want to push it to a true 10 out of 10, you will still want to spend time fine-tuning the camera curves, matching every cut to the exact drum beat, and double-checking your historical borders.
But look at the trade-off:
Cost: zero dollars for the entire map and animation engine.
Speed: you can iterate on borders, flags, and camera angles in minutes just by typing what to fix—instead of rebuilding timelines from scratch.
And once you pair it with original ElevenLabs narration, you have a repeatable format that is actually safe to monetize.

---

## 06 // OUTRO & CTA (5:50 – 6:20)
[VISUAL: Pip + Notion kit card + Comment & Subscribe CTA]
That is the complete workflow—taking a 10-million-view viral format, breaking down how it works, and rebuilding it for free inside Google Antigravity.
You can grab the free Map Skill file, starter prompt, and ElevenLabs voice preset inside the Notion guide linked in the description.
Drop a comment below telling me which viral channel or editing style you want me to reverse-engineer next—hit subscribe, and I will see you in the next breakdown.
