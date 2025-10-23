const { app, BrowserWindow, screen, globalShortcut } = require('electron');

let mainWindow;
const MOVE_STEP = 20; // pixels to move per arrow key press

function createWindow() {
  const { width, height } = screen.getPrimaryDisplay().workAreaSize;
  
  mainWindow = new BrowserWindow({
    width: 800,
    height: 250,
    x: width - 820,
    y: 20,
    frame: false,
    transparent: true,
    alwaysOnTop: false, // Below other windows
    skipTaskbar: true,
    resizable: false,
    movable: false,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      backgroundThrottling: false
    }
  });

  // Make it click-through (clicks pass to desktop)
  mainWindow.setIgnoreMouseEvents(true);
  
  // Keep below all windows
  mainWindow.setAlwaysOnTop(false, 'normal', -1);

  mainWindow.loadFile('clock-widget.html');

  mainWindow.setSkipTaskbar(true);

  // Register global arrow key shortcuts for moving the widget
  globalShortcut.register('CommandOrControl+Shift+Left', () => {
    const pos = mainWindow.getPosition();
    mainWindow.setPosition(pos[0] - MOVE_STEP, pos[1]);
  });

  globalShortcut.register('CommandOrControl+Shift+Right', () => {
    const pos = mainWindow.getPosition();
    mainWindow.setPosition(pos[0] + MOVE_STEP, pos[1]);
  });

  globalShortcut.register('CommandOrControl+Shift+Up', () => {
    const pos = mainWindow.getPosition();
    mainWindow.setPosition(pos[0], pos[1] - MOVE_STEP);
  });

  globalShortcut.register('CommandOrControl+Shift+Down', () => {
    const pos = mainWindow.getPosition();
    mainWindow.setPosition(pos[0], pos[1] + MOVE_STEP);
  });

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

app.whenReady().then(() => {
  createWindow();
});

app.on('window-all-closed', () => {
  globalShortcut.unregisterAll();
  app.quit();
});

app.on('activate', () => {
  if (mainWindow === null) {
    createWindow();
  }
});

