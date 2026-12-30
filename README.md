# APEX Notch for Windows

A lightweight floating desktop interface for Windows, built with Electron.

## Included features
- Frameless, transparent, always-on-top desktop window.
- Arabic-first compact Notch interface.
- Text input interface.
- Speech recognition through Chromium Web Speech API when supported by the runtime and available network services.
- Pin, minimize, and close controls.
- Windows NSIS installer and portable executable build targets.

## Important limitations
This version is a desktop interface shell. It does **not** connect to an AI model, generate AI answers, or speak AI responses. Speech recognition only converts supported incoming speech to text; it is not an AI voice conversation. Web Speech API availability and network requirements depend on the Electron/Chromium runtime and the speech service.

## Run locally
Requires Node.js 22 or later.

```bash
npm install
npm start
```

## Build on Windows
```bash
npm install
npm run dist
```

Build outputs are written to `dist/`. The GitHub Actions workflow builds both an NSIS installer and a portable executable and uploads them as the `APEX-Notch-Windows` artifact.

## Download a build
Open the repository's Actions tab, select the latest successful **Build APEX Notch for Windows** run, then download the `APEX-Notch-Windows` artifact.
