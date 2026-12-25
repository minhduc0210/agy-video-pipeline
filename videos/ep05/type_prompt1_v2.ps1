Add-Type -AssemblyName System.Windows.Forms

$prompt = @'
Good start on typography and pacing, but Acts 1, 4, and 5 look too abstract (basic rectangles, jagged coast lines, and generic circles that don't visually explain the story on their own). Upgrade projects/test1_vox/index.html to match the visual richness of @styles/vox-halftone/demo/index.html:

1. Act 1 (0–7s): Replace the jagged coastline with a smooth, geographically accurate Tokyo Bay & Kanto Plain silhouette (including Chiba/Boso Peninsula and Miura Peninsula) with realistic topographic contour lines, subtle city-block density shading, and a clean scale bar (e.g., "50 km").
2. Act 4 (21–28s): Replace the flat rectangles and dots with recognizable top-down / isometric illustrations: actual stylized cars bumper-to-bumper with brake lights on the 6-lane highway (left), and a recognizable Tokyo neighborhood street (right) with storefronts, trees, pedestrians, a highlighted off-street parking bay with a car + checkmark badge for "Shako Shomeisho", and a passing commuter train.
3. Act 5 (28–35s): Replace the abstract concentric circles with a clear visual throughput comparison—showing how many people 1 rail track carries vs. 6 lanes of cars (using crisp silhouette icons/train cars vs. gridlocked car columns) before the final yellow strip.

Keep Acts 2 and 3, re-run readcheck.mjs --aspect 16:9, and re-render to out/test1_vox_v2.mp4.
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
