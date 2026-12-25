Add-Type -AssemblyName System.Windows.Forms

$prompt = @'
Follow the 5-step workflow in @skills/explainer-video/SKILL.md and strictly match the visual rules, color palette (#183953, #E9DBBE, #8FB4B4, #FFDB26, #131313), Georgia italic / bold Helvetica typography, and shot pacing in @styles/vox-halftone/STYLE.md (inspect @styles/vox-halftone/demo/index.html as your quality bar).

Build a 35-second 16:9 (1920x1080, 30fps) explainer video in pure code at projects/test1_vox/index.html on the topic: "Why Tokyo Has Almost Zero Traffic Jams — Despite 37 Million People."

Requirements:
1. First, write a tight 5-beat English narration script (~85–95 words, targeting ~35 seconds) and run core/audio/tts_align.py to generate voiceover + exact word-aligned captions.json, then drive every scene cut from those timestamps using ExplainerStage (/core/runtime/stage.js).
2. Structure 5 distinct visual acts (editorial_pulse BGM + procedural Foley events):
   - Act 1 (0–7s): Oblique stylized map of Greater Tokyo with yellow locator pin & italic label showing "37 Million People" packed into the Kanto Plain.
   - Act 2 (7–14s): Halftone paper-fold comparison highlighting Tokyo's low car ownership vs. massive rail share with sweeping #FFDB26 yellow highlight strips.
   - Act 3 (14–21s): Animated multi-line commuter rail schematic showing interlocking subway/train loops (Yamanote & metro lines) moving smoothly across the city grid.
   - Act 4 (21–28s): Street-level architectural diagram showing Tokyo's proof-of-parking law ("Shako Shomeisho") and narrow pedestrian/mixed-use zoning vs. wide highway sprawl.
   - Act 5 (28–35s): Pull out to an editorial summary plate comparing Tokyo's transit-first blueprint against car-dependent megacities, ending on the bold yellow takeaway strip.
3. Draw all headlines, tags, and annotations via st.drawText / st.drawChip. Run node core/render/readcheck.mjs projects/test1_vox/index.html --aspect 16:9 and fix any overlap/clipping issues yourself.
4. Render the final voiced, -14 LUFS mastered MP4 using node core/build-film.mjs to out/test1_vox.mp4. Do not ask me questions—execute end-to-end.
'@

Write-Host "Click into the Antigravity chat box! Typing starts in:" -ForegroundColor Cyan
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
        Start-Sleep -Milliseconds 4
    }
    if ($li -lt $lines.Length - 1) {
        # Shift+Enter for newline without submitting
        [System.Windows.Forms.SendKeys]::SendWait("+{ENTER}")
        Start-Sleep -Milliseconds 15
    }
}

Write-Host "Done! Press Enter in chat when ready." -ForegroundColor Green
