const { app, BrowserWindow } = require('electron');

app.whenReady().then(() => {
  const win = new BrowserWindow({
    width: 460,
    height: 760,
    autoHideMenuBar: true
  });
  win.loadFile('index.html');
});
