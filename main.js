const { app, BrowserWindow } = require('electron');
const path = require('path');

let mainWindow;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    autoHideMenuBar: true, // Hide menu bar
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
    },
  });

  // Load the Next.js app running on localhost
  // We'll try port 3000 first, but in a real dev setup you might want to wait for it
  const devUrl = 'http://localhost:3000';
  
  mainWindow.loadURL(devUrl).catch((err) => {
      console.log('Error loading URL, retrying in 1s...');
      setTimeout(() => {
          mainWindow.loadURL(devUrl);
      }, 1000);
  });

  // Open the DevTools.
  // mainWindow.webContents.openDevTools();

  mainWindow.on('closed', function () {
    mainWindow = null;
  });
}

app.on('ready', createWindow);

app.on('window-all-closed', function () {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', function () {
  if (mainWindow === null) {
    createWindow();
  }
});
