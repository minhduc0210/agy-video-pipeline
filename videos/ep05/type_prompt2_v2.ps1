Add-Type -AssemblyName System.Windows.Forms

$prompt = @'
Good atmosphere in Acts 1 and 5, but projects/test2_fern/index.html has major 3D logic, character, and physics bugs that must be fixed:

1. Fix the Security Camera Light Cone (7–28s): The cyan spotlight cone is way too wide and sweeps across the central pedestal, which ruins the "camera's blind spot" story. Narrow the cyan cone angle significantly and aim its sweep strictly along the outer left/front floor corridor, leaving a clearly visible dark blind spot over the central pedestal and descent path.
2. Fix Glass Case Clipping (18–23s): Right now the thief clips straight through the closed glass case before it lifts. Keep the thief suspended safely above/beside the case while the glass case lifts completely clear first, then lower or reach down without intersecting any glass wall.
3. Upgrade Character & Extraction Animation (14–28s): Give the 3D thief articulated upper/lower arms, hands, knees, and subtle harness swing rather than stiff boxes. At 23–27s, animate the thief's arm reaching out to physically grab the golden artifact and hold it in-hand as they ascend—never let the artifact float into the chest and vanish.

Keep the HUD timecode, distance ruler, and Act 5 floor plan, re-run node core/render/readcheck.mjs projects/test2_fern/index.html --aspect 16:9, and render the updated version to out/test2_fern_v2.mp4.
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
    }
    if ($li -lt $lines.Length - 1) {
        [System.Windows.Forms.SendKeys]::SendWait("+{ENTER}")
        Start-Sleep -Milliseconds 5
    }
}

Write-Host "Done! Press Enter in chat when ready." -ForegroundColor Green
