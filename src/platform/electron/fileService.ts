/*
 * @Author: renlv
 * 
 * Copyright (c) 2025 by 用户/公司名, All Rights Reserved. 
 * @Date: 2025-12-25 10:22:35
 * @Description: 
 * @FilePath: \my-electron-vue-app\src\platform\electron\fileService.ts
 * @LastEditors: renlv
 * @LastEditTime: 2025-12-25 13:41:25
 */


export const electronFileService = {
  async save(content: string, filename: string) {
    // ✅ 通过 preload 注入的全局 API 调用
    if (window.electronAPI?.saveFile) {
      return await window.electronAPI.saveFile(content, filename);
    } else {
      console.warn('electronAPI not available');
    }
  }
};