'use strict';

const path = require('node:path');
const { app, BrowserWindow, Menu, dialog, powerMonitor, protocol, session } = require('electron');
const { SCHEME, ORIGIN, START_URL, isLocal, isGamePage, createHandler } = require('./protocol.cjs');

const APP_NAME = 'Area 1';
app.setName(APP_NAME);
app.enableSandbox();
if (process.platform === 'win32') app.setAppUserModelId('com.area1.beyondthewalls');

protocol.registerSchemesAsPrivileged([{
  scheme: SCHEME,
  privileges: {
    standard: true,
    secure: true,
    supportFetchAPI: true,
    stream: true,
    bypassCSP: false,
  },
}]);

app.commandLine.appendSwitch('disable-background-networking');
app.commandLine.appendSwitch('disable-component-update');

let mainWindow = null;

function liveWindow() {
  return mainWindow && !mainWindow.isDestroyed() ? mainWindow : null;
}

function pauseGame() {
  const win = liveWindow();
  if (!win) return;
  const contents = win.webContents;
  if (contents.isDestroyed() || contents.isLoadingMainFrame() || !isGamePage(contents.getURL())) return;
  contents.executeJavaScript(`(() => {
    try {
      if (document.pointerLockElement) document.exitPointerLock();
    } catch (_) {}
    window.dispatchEvent(new CustomEvent('area1:pause'));
    window.dispatchEvent(new Event('blur'));
    if (window.__A1 && typeof window.__A1.pause === 'function') window.__A1.pause();
  })()`, false).catch(() => {});
}

function toggleFullscreen() {
  const win = liveWindow();
  if (!win) return;
  win.setFullScreen(!win.isFullScreen());
}

function allowedRequest(value) {
  if (isLocal(value)) return true;
  if (value.startsWith('data:')) return true;
  return value.startsWith(`blob:${ORIGIN}/`);
}

function allowedPermission(contents, permission, url) {
  const win = liveWindow();
  return Boolean(win && contents === win.webContents &&
    (permission === 'pointerLock' || permission === 'fullscreen') &&
    isGamePage(contents.getURL()) && (!url || isLocal(url)));
}

function createWindow(gameSession) {
  const win = new BrowserWindow({
    width: 1280,
    height: 800,
    minWidth: 640,
    minHeight: 480,
    title: 'Area 1: Beyond the Walls',
    backgroundColor: '#0d1117',
    show: false,
    autoHideMenuBar: true,
    fullscreenable: true,
    webPreferences: {
      session: gameSession,
      contextIsolation: true,
      sandbox: true,
      nodeIntegration: false,
      nodeIntegrationInWorker: false,
      nodeIntegrationInSubFrames: false,
      webSecurity: true,
      allowRunningInsecureContent: false,
      webviewTag: false,
      navigateOnDragDrop: false,
      spellcheck: false,
      devTools: false,
      backgroundThrottling: true,
    },
  });
  mainWindow = win;
  const contents = win.webContents;
  contents.setWebRTCIPHandlingPolicy('disable_non_proxied_udp');

  win.once('ready-to-show', () => win.show());
  win.on('page-title-updated', (event) => event.preventDefault());

  const restrictNavigation = (event, legacyUrl) => {
    const url = typeof event.url === 'string' ? event.url : legacyUrl;
    if (!isGamePage(url) || event.isMainFrame === false) event.preventDefault();
  };
  contents.on('will-navigate', restrictNavigation);
  contents.on('will-frame-navigate', restrictNavigation);
  contents.on('will-redirect', restrictNavigation);
  contents.setWindowOpenHandler(() => ({ action: 'deny' }));
  contents.on('will-attach-webview', (event) => event.preventDefault());

  contents.on('before-input-event', (event, input) => {
    if (input.type !== 'keyDown') return;
    const f11 = input.key === 'F11' && !input.control && !input.meta && !input.alt && !input.shift;
    const macShortcut = (input.code === 'KeyF' || input.key.toLowerCase() === 'f') &&
      input.control && input.meta && !input.alt && !input.shift;
    if (f11 || macShortcut) {
      event.preventDefault();
      if (!input.isAutoRepeat) toggleFullscreen();
    }
  });

  win.on('blur', pauseGame);
  win.on('minimize', pauseGame);
  win.on('hide', pauseGame);
  win.on('close', pauseGame);
  win.on('closed', () => {
    if (mainWindow === win) mainWindow = null;
  });

  contents.on('render-process-gone', (_event, details) => {
    if (details.reason === 'clean-exit' || win.isDestroyed()) return;
    dialog.showMessageBox(win, {
      type: 'error',
      title: APP_NAME,
      message: 'The game stopped unexpectedly.',
      detail: `Renderer exited: ${details.reason}`,
      buttons: ['Reload game', 'Quit'],
      defaultId: 0,
      cancelId: 1,
    }).then(({ response }) => {
      if (response === 0 && !win.isDestroyed()) win.loadURL(START_URL).catch(showLoadError);
      else app.quit();
    });
  });

  win.loadURL(START_URL).catch(showLoadError);
  return win;
}

function showLoadError(error) {
  dialog.showErrorBox(APP_NAME, `Unable to load the game.\n\n${error.message}`);
  app.quit();
}

function installMenu() {
  const mac = process.platform === 'darwin';
  const template = [];
  if (mac) {
    template.push({
      label: APP_NAME,
      submenu: [
        { role: 'about', label: `About ${APP_NAME}` },
        { type: 'separator' },
        { role: 'services' },
        { type: 'separator' },
        { role: 'hide', label: `Hide ${APP_NAME}` },
        { role: 'hideOthers' },
        { role: 'unhide' },
        { type: 'separator' },
        { role: 'quit', label: `Quit ${APP_NAME}` },
      ],
    });
  }
  template.push(
    {
      label: 'Game',
      submenu: [
        { label: 'Pause', click: pauseGame },
        { type: 'separator' },
        mac ? { role: 'close' } : { role: 'quit' },
      ],
    },
    {
      label: 'Edit',
      submenu: [
        { role: 'undo' },
        { role: 'redo' },
        { type: 'separator' },
        { role: 'cut' },
        { role: 'copy' },
        { role: 'paste' },
        ...(mac ? [{ role: 'pasteAndMatchStyle' }] : []),
        { role: 'delete' },
        { role: 'selectAll' },
      ],
    },
    {
      label: 'View',
      submenu: [
        {
          label: 'Toggle Full Screen',
          accelerator: mac ? 'Control+Command+F' : 'F11',
          // Keyboard shortcuts are handled by before-input-event to avoid toggling twice.
          registerAccelerator: false,
          click: toggleFullscreen,
        },
      ],
    },
    {
      label: 'Window',
      role: mac ? 'windowMenu' : undefined,
      submenu: [
        { role: 'minimize' },
        { role: 'zoom' },
        ...(mac ? [{ type: 'separator' }, { role: 'front' }] : [{ role: 'close' }]),
      ],
    },
  );
  Menu.setApplicationMenu(Menu.buildFromTemplate(template));
}

if (!app.requestSingleInstanceLock()) {
  app.quit();
} else {
  app.on('second-instance', () => {
    const win = liveWindow();
    if (win) {
      if (win.isMinimized()) win.restore();
      win.show();
      win.focus();
    }
  });

  app.whenReady().then(() => {
    const gameSession = session.defaultSession;
    gameSession.setSpellCheckerEnabled(false);
    gameSession.protocol.handle(SCHEME, createHandler(path.join(__dirname, 'game')));
    gameSession.webRequest.onBeforeRequest((details, callback) => {
      callback({ cancel: !allowedRequest(details.url) });
    });
    gameSession.setPermissionRequestHandler((contents, permission, callback, details) => {
      const allowed = allowedPermission(contents, permission, details && details.requestingUrl) &&
        (!details || details.isMainFrame !== false);
      callback(allowed);
    });
    gameSession.setPermissionCheckHandler((contents, permission, requestingOrigin, details) => {
      return allowedPermission(contents, permission, requestingOrigin) &&
        (!details || details.isMainFrame !== false);
    });
    gameSession.setDevicePermissionHandler(() => false);
    gameSession.on('will-download', (event) => event.preventDefault());

    app.setAboutPanelOptions({
      applicationName: 'Area 1: Beyond the Walls',
      applicationVersion: app.getVersion(),
    });
    installMenu();
    createWindow(gameSession);

    powerMonitor.on('suspend', pauseGame);
    powerMonitor.on('lock-screen', pauseGame);
    app.on('activate', () => {
      const win = liveWindow();
      if (win) {
        win.show();
        win.focus();
      } else {
        createWindow(gameSession);
      }
    });
  }).catch(showLoadError);

  app.on('before-quit', pauseGame);
  app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') app.quit();
  });
}
