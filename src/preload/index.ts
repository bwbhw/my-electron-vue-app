/*
 * @Author: renlv
 * 
 * Copyright (c) 2025 by 用户/公司名, All Rights Reserved. 
 * @Date: 2025-12-25 10:23:05
 * @Description: 
 * @FilePath: \my-electron-vue-app\src\preload\index.ts
 * @LastEditors: renlv
 * @LastEditTime: 2025-12-25 10:23:29
 */
import { contextBridge, ipcRenderer } from 'electron';

contextBridge.exposeInMainWorld('electronAPI', {
  createTray: () => ipcRenderer.send('tray:create'),
  // 👇 新增：暴露 saveFile 方法
  saveFile: (content: string, filename: string) =>
    ipcRenderer.invoke('file:save', content, filename)
});