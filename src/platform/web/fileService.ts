/*
 * @Author: renlv
 * 
 * Copyright (c) 2025 by 用户/公司名, All Rights Reserved. 
 * @Date: 2025-12-25 10:22:07
 * @Description: 
 * @FilePath: \my-electron-vue-app\src\platform\web\fileService.ts
 * @LastEditors: renlv
 * @LastEditTime: 2025-12-25 10:22:27
 */
export const webFileService = {
  async save(content: string, filename: string) {
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  }
};