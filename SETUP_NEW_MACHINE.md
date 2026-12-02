# New Machine Environment Check & Setup Guide

Run these commands in PowerShell inside the project root (`test-hyper/`) when moving to a new Windows machine.

## 1. Quick Check (Verify What Is Installed)

```powershell
# Check Node.js, Python, FFmpeg, FFprobe
node -v
python --version
ffmpeg -version
ffprobe -version

# Check Python packages (Kokoro TTS + audio + YouTube research)
python -c "import kokoro, soundfile, yt_dlp; print('Python packages OK')"

# Check HyperFrames environment
npx hyperframes doctor
```

## 2. Install Missing Dependencies

### A. System Tools (Node.js & FFmpeg)
```powershell
winget install --id OpenJS.NodeJS.LTS -e --accept-package-agreements --accept-source-agreements
winget install --id Gyan.FFmpeg -e --accept-package-agreements --accept-source-agreements
```
*(Restart your terminal after installing so `PATH` updates.)*

### B. Python Packages (Kokoro TTS, Soundfile, yt-dlp)
```powershell
python -m pip install kokoro soundfile yt-dlp
```

### C. Node / Three.js (Inside a Video Folder)
```powershell
npm install three
```

### D. Optional: Local Whisper Transcription (`whisper-cpp`)
```powershell
# Or set HYPERFRAMES_WHISPER_PATH to whisper-cli.exe
winget install -e --id Git.Git
winget install -e --id Kitware.CMake
```
