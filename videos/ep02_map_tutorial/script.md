# EP02 Script — Recreating 10M-View Viral Map Shorts for $0 (Google Antigravity)

## 01 // HOOK & PROOF
This simple map Short has nearly 10 million views.
And it is not a lucky one-off—this entire channel is packed with million-view map animations using the exact same format.
Normally, if you want to make videos like this, you have to pay for After Effects, buy a three-hundred-dollar plugin like GEOlayers, and spend hours keyframing camera paths and borders by hand.
I wanted to see if I could recreate this entire style without touching After Effects at all—100% in code, for zero dollars, using Google Antigravity.
Here is a quick look at what we are going to build today.
And in the next few minutes, I will walk you through the exact workflow—starting from a blank project folder, all the way to the final side-by-side comparison.

## 02 // SETUP & ONE-SKILL PROMPT
Let’s start from a completely blank project folder inside Google Antigravity.
Instead of writing a giant prompt from scratch every time, I packed the entire playbook—MapLibre GL for the 3D camera, free ESRI satellite tiles, GeoJSON country borders, and HyperFrames rendering rules—into one reusable skill file.
I drop that skill file right into the chat and hit enter.
Right away, Antigravity checks my environment, verifies HyperFrames, yt-dlp, and FFmpeg, and sets up the project structure automatically.
Once setup finishes, it gives me two options: reverse-engineer an existing viral Short, or build an original topic from scratch.
I pick Option A and paste the link to the viral MapFusion Short.
From there, the agent downloads the reference video, extracts the frames, and maps out every cut, camera zoom, and territory transition on its own.

## 03 // BUILDING DRAFT 1
Next, it asks me to confirm a few quick settings—my channel watermark, whether to keep the country flags, and whether to skip the outro.
I confirm, and the agent gets straight to work.
It pulls real PNG flags from Wikimedia Commons, writes the animation timeline in code, checks for layout errors, and renders Draft One.

## 04 // REALITY CHECK: BUG 1 (GLITCHING BASEMAP)
Now, let’s be honest: AI rarely nails a complex animation on the first try.
Take a look at Draft One.
The camera moves and borders are there, but the satellite map is flickering and glitching like crazy.
Instead of digging through hundreds of lines of code myself, I just tell Antigravity what went wrong in plain English: "the video is glitching and very unstable, investigate and fix it."
Within seconds, the agent finds the root cause: MapLibre GL was fetching satellite tiles over the network while HyperFrames captured frames in parallel, so half the frames rendered before the tiles finished loading.
Its fix? It writes a script to pre-bake a deterministic, 1,341-frame satellite basemap video first, and wires that baked video straight into the composition.

## 05 // REALITY CHECK: BUG 2 (FLAGS STUCK IN CENTER)
Once that render finishes, the map is rock-solid—zero flickering.
But I spot a second issue right away: the country flags are stuck in the center of the screen instead of following the territory shapes as the camera moves.
Again, I describe what I see in one sentence.
The agent checks its own bake script and catches a subtle GSAP bug: calling timeline seek without a second argument suppresses update events by default, so the flag projection never fired while baking.
It fixes that one line, re-bakes the basemap, and renders Version Two.
Look at the preview on the right—smooth satellite fly-throughs, sharp borders, and the flags locked cleanly inside each country.

## 06 // SIDE-BY-SIDE COMPARISON & OUTRO
Now let’s put the original 10-million-view Short and our Version Two demo side by side.
Quick note: this demo is purely for educational and workflow purposes. Some historical borders and flags here are not fact-checked—so always verify your maps before publishing.
To be completely fair, is a raw code draft as razor-sharp as a manually keyframed After Effects edit? Not 100% yet—you still want to fine-tune a few historical flags and sync your cuts tightly to a hard-hitting beat.
But look at the trade-off: zero dollars in paid plugins, zero manual keyframing, and you can fix bugs or swap entire empires in minutes just by typing what to change.
I put the exact all-in-one Map Shorts skill file inside the free guide linked in the description so you can try this yourself.
Drop a comment telling me which viral editing style you want me to reverse-engineer next, hit subscribe, and I will see you in the next one.
