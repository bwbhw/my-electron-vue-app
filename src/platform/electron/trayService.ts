/*
 * @Author: renlv
 * 
 * Copyright (c) 2025 by 用户/公司名, All Rights Reserved. 
 * @Date: 2025-12-25 10:31:26
 * @Description: 
 * @FilePath: \my-electron-vue-app\src\platform\electron\trayService.ts
 * @LastEditors: renlv
 * @LastEditTime: 2025-12-25 10:31:41
 */
export const electronTrayService = {
  createTray() {
    window.electronAPI?.createTray?.();
  }
};