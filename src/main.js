const { app, BrowserWindow, ipcMain, screen, session } = require('electron');
const path = require('path');

let win = null;

function createWindow() {
  const display = screen.getPrimaryDisplay();
  const area = display.workArea;

  win = new BrowserWindow({
    width: 520,
    height: 190,
    x: Math.round(area.x + (area.width - 520) / 2),
    y: area.y + 18,
    frame: false,
    transparent: true,
    resizable: false,
    movable: true,
    alwaysOnTop: true,
    skipTaskbar: false,
    show: false,
    backgroundColor: '#00000000',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true
    }
  });

  win.setAlwaysOnTop(true, 'screen-saver');
  win.loadFile(path.join(__dirname, 'index.html'));
  win.once('ready-to-show', () => {
    if (win && !win.isDestroyed()) win.show();
  });
  win.on('closed', () => {
    win = null;
  });
}

app.whenReady().then(() => {
  // Allow only the browser media permission needed by microphone features.
  session.defaultSession.setPermissionRequestHandler((webContents, permission, callback) => {
    const allowed = permission === 'media' && webContents.getURL().startsWith('file://');
    callback(allowed);
  });

  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

ipcMain.on('window:minimize', () => {
  if (win && !win.isDestroyed()) win.minimize();
});

ipcMain.on('window:close', () => {
  if (win && !win.isDestroyed()) win.close();
});

ipcMain.on('window:toggle-top', (_event, enabled) => {
  if (win && !win.isDestroyed()) {
    win.setAlwaysOnTop(Boolean(enabled), 'screen-saver');
  }
});
