/*
 * @Author: renlv
 * 
 * Copyright (c) 2025 by 用户/公司名, All Rights Reserved. 
 * @Date: 2025-12-25 10:21:12
 * @Description: 
 * @FilePath: \my-electron-vue-app\src\platform\types.ts
 * @LastEditors: renlv
 * @LastEditTime: 2025-12-25 10:21:34
 */
export interface FileService {
  save(content: string, filename: string): Promise<void>;
}
export interface TrayService {
  createTray(): void;
}