"use strict";
const electron = require("electron");
const path = require("path");
const fs = require("fs/promises");
const DEV_SERVER_PORT = 5173;
let mainWindow = null;
let appTray = null;
function createWindow() {
  const preloadPath = electron.app.isPackaged ? path.join(__dirname, "../preload/index.js") : path.join(__dirname, "../preload/index.js");
  mainWindow = new electron.BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      // 开发时可先注释 preload
      preload: preloadPath,
      contextIsolation: true
    }
  });
  if (electron.app.isPackaged) {
    mainWindow.loadFile(path.join(__dirname, "../renderer/index.html"));
  } else {
    mainWindow.loadURL(`http://localhost:${DEV_SERVER_PORT}`);
  }
}
electron.app.whenReady().then(createWindow);
electron.ipcMain.handle("file:save", async (_, content, filename) => {
  const { canceled, filePath } = await electron.dialog.showSaveDialog({ defaultPath: filename });
  if (!canceled && filePath) await fs.writeFile(filePath, content);
});
electron.ipcMain.on("tray:create", () => {
  if (appTray) return;
  const iconPath = path.join(__dirname, "../public/logo.png");
  appTray = new electron.Tray(iconPath);
  const menu = electron.Menu.buildFromTemplate([
    { label: "显示", click: () => mainWindow?.show() },
    { label: "退出", click: () => electron.app.quit() }
  ]);
  appTray.setContextMenu(menu);
});
electron.app.on("window-all-closed", () => {
  if (process.platform !== "darwin") electron.app.quit();
});
