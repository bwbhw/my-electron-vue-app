/*
 * @Author: renlv
 * 
 * Copyright (c) 2025 by 用户/公司名, All Rights Reserved. 
 * @Date: 2025-12-25 10:21:42
 * @Description: 
 * @FilePath: \my-electron-vue-app\src\platform\index.ts
 * @LastEditors: renlv
 * @LastEditTime: 2025-12-25 10:21:59
 */
import type { FileService, TrayService } from './types';

let fileService: FileService;
let trayService: TrayService | null = null;

if (__PLATFORM__ === 'electron') {
  const { electronFileService } = await import('./electron/fileService');
  const { electronTrayService } = await import('./electron/trayService');
  fileService = electronFileService;
  trayService = electronTrayService;
} else {
  const { webFileService } = await import('./web/fileService');
  fileService = webFileService;
}

export { fileService, trayService };