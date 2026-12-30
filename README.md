# APEX Notch for Windows

A lightweight floating desktop shell inspired by the supplied APEX Notch reference.

## Features
- Frameless, transparent, always-on-top desktop window.
- Arabic-first compact Notch interface.
- Text input UI and browser speech-recognition integration where the runtime supports it.
- Pin, minimize, and close controls.
- Windows installer (NSIS) and portable executable builds via GitHub Actions.

> Important: This release is a desktop UI shell. It does not connect to an AI service or generate spoken AI answers yet. Speech recognition depends on Chromium/Web Speech API support and may require network access.

## Build status

The Windows build workflow installs dependencies directly with npm and does not require a committed lockfile.

## Run locally
```bash
npm install
npm start
```

## Build on Windows
```bash
npm install
npm run dist
```
Artifacts are generated in `dist/`.

## Download
Open the repository's **Actions** tab, choose the latest successful **Build APEX Notch for Windows** run, and download the `APEX-Notch-Windows` artifact.
