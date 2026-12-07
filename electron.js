const { app, BrowserWindow } = require('electron');
const path = require('path');

app.whenReady().then(() => {
  const win = new BrowserWindow({
    width: 460,
    height: 760,
    autoHideMenuBar: true,
    icon: path.join(__dirname, 'icon.png')
  });
  win.loadFile('index.html');
});
