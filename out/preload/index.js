"use strict";
const electron = require("electron");
electron.contextBridge.exposeInMainWorld("electronAPI", {
  createTray: () => electron.ipcRenderer.send("tray:create"),
  // 👇 新增：暴露 saveFile 方法
  saveFile: (content, filename) => electron.ipcRenderer.invoke("file:save", content, filename)
});
