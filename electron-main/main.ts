/*
 * @Author: renlv
 * 
 * Copyright (c) 2025 by 用户/公司名, All Rights Reserved. 
 * @Date: 2025-12-25 10:23:37
 * @Description: 
 * @FilePath: \my-electron-vue-app\electron-main\main.ts
 * @LastEditors: renlv
 * @LastEditTime: 2025-12-25 13:36:40
 */
// electron-main/main.ts
import { app, BrowserWindow, ipcMain, dialog, Tray, Menu } from 'electron';
import path from 'path';
import fs from 'fs/promises';
import { DEV_SERVER_PORT } from '../build/constants';
let mainWindow: BrowserWindow | null = null;
let appTray: Tray | null = null;

function createWindow() {
    const preloadPath = app.isPackaged
    ? path.join(__dirname, '../preload/index.js')      // 生产：out/main → out/preload
    : path.join(__dirname, '../preload/index.js'); // 开发：electron-main → src/preload
  mainWindow = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      // 开发时可先注释 preload
      preload: preloadPath,
      contextIsolation: true
    }
  });

 if (app.isPackaged) {
    // 生产：加载本地 HTML
    mainWindow.loadFile(path.join(__dirname, '../renderer/index.html'));
  } else {
    // 开发：加载 Vite 服务器
    mainWindow.loadURL(`http://localhost:${DEV_SERVER_PORT}`);
  }
}

app.whenReady().then(createWindow);

ipcMain.handle('file:save', async (_, content: string, filename: string) => {
  const { canceled, filePath } = await dialog.showSaveDialog({ defaultPath: filename });
  if (!canceled && filePath) await fs.writeFile(filePath, content);
});

ipcMain.on('tray:create', () => {
  if (appTray) return;
  const iconPath = path.join(__dirname, '../public/logo.png');
  appTray = new Tray(iconPath);
  const menu = Menu.buildFromTemplate([
    { label: '显示', click: () => mainWindow?.show() },
    { label: '退出', click: () => app.quit() }
  ]);
  appTray.setContextMenu(menu);
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});