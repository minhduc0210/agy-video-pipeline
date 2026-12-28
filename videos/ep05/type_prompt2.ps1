Add-Type -AssemblyName System.Windows.Forms

$prompt = @'
IGNORE all previous vox-halftone / Tokyo conversation context—this is a completely separate 3D video task.

Follow the 5-step workflow in @skills/explainer-video/SKILL.md and strictly match the cool steel/concrete 3D aesthetic, lighting accents (amber focal light, cyan camera sweep, crimson laser beam), top timecode clock, lower distance ruler, and smooth camera blending in @styles/fern-3d-crime-room/STYLE.md (inspect @styles/fern-3d-crime-room/demo/index.html as your quality bar).

Build a 35-second 16:9 (1920x1080, 30fps) 3D isometric reconstruction in pure Three.js code at projects/test2_fern/index.html on the topic: "The 90-Second Museum Heist: How One Open Vent Beat a $10M Laser Grid."

Requirements:
1. First, write a suspenseful 5-beat English narration script (~85–95 words, targeting ~35 seconds) and run core/audio/tts_align.py to generate voiceover + word-aligned captions.json, syncing every camera transition and event cue to those timestamps via ExplainerStage (/core/runtime/stage.js).
2. Structure 5 continuous 3D camera acts (docu_drone BGM + procedural Foley events):
   - Act 1 (0–7s): Wide isometric orbit of a dark concrete museum gallery at night; an amber spotlight illuminates the central glass pedestal while crimson laser beams crisscross the floor, with 3 evidence cards folding in.
   - Act 2 (7–14s): Camera pushes up toward the ceiling duct as an unlocked metal air vent swings open; a cyan security camera sweep misses the blind spot above the beam array.
   - Act 3 (14–21s): Smooth vertical tracking shot as a silhouetted 3D figure descends on a harness right between the crimson laser planes, synced to the lower distance ruler.
   - Act 4 (21–28s): Tight low tracking shot alongside the pedestal as the glass case lifts and a red reflection flares inches from the laser grid, while the top timecode clock ticks toward 00:01:30:00.
   - Act 5 (28–35s): Camera rises smoothly into a measured overhead floor plan showing the entry vent, security camera blind spot, laser grid boundaries, and the 90-second escape vector with closing evidence callouts.
3. Ensure deterministic window.seekTo(t) (no Math.random/Date.now), draw all HUD/evidence labels via st.drawText / st.drawChip, run node core/render/readcheck.mjs projects/test2_fern/index.html --aspect 16:9 and fix any layout issues yourself.
4. Render the final voiced, -14 LUFS mastered MP4 using node core/build-film.mjs to out/test2_fern.mp4. Do not ask me questions—execute end-to-end.
'@

Write-Host "Click into the NEW Antigravity chat box! Typing starts in:" -ForegroundColor Cyan
for ($i = 10; $i -ge 1; $i--) {
    Write-Host "  $i..." -ForegroundColor Yellow
    Start-Sleep -Seconds 1
}
Write-Host "Typing now!" -ForegroundColor Green

$special = @('+', '^', '%', '~', '(', ')', '[', ']', '{', '}')
$lines = $prompt -split "`r?`n"

for ($li = 0; $li -lt $lines.Length; $li++) {
    $line = $lines[$li]
    foreach ($ch in $line.ToCharArray()) {
        $s = [string]$ch
        if ($special -contains $s) {
            [System.Windows.Forms.SendKeys]::SendWait("{$s}")
        } else {
            [System.Windows.Forms.SendKeys]::SendWait($s)
        }
    }
    if ($li -lt $lines.Length - 1) {
        [System.Windows.Forms.SendKeys]::SendWait("+{ENTER}")
        Start-Sleep -Milliseconds 5
    }
}

Write-Host "Done! Press Enter in chat when ready." -ForegroundColor Green
