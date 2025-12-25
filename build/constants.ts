/*
 * @Author: renlv
 * 
 * Copyright (c) 2025 by 用户/公司名, All Rights Reserved. 
 * @Date: 2025-12-25 12:57:10
 * @Description: 
 * @FilePath: \my-electron-vue-app\build\constants.ts
 * @LastEditors: renlv
 * @LastEditTime: 2025-12-25 13:43:13
 */

export const DEV_SERVER_PORT = 7000;

// 👇 新增：API 基础地址
export const API_BASE_URL = process.env.NODE_ENV === 'production' ? 'https://api.yourdomain.com' : `http://localhost:${DEV_SERVER_PORT}/api`; 

// 后端地址
export const DEV_SERVER_ADDRESS = "http://localhost:8080";