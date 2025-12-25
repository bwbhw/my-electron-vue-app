/*
 * @Author: renlv
 * 
 * Copyright (c) 2025 by 用户/公司名, All Rights Reserved. 
 * @Date: 2025-12-25 13:44:27
 * @Description: 
 * @FilePath: \my-electron-vue-app\src\renderer\plugins\axios.ts
 * @LastEditors: renlv
 * @LastEditTime: 2025-12-25 13:46:41
 */
// src/plugins/axios.ts
import axios, { AxiosInstance, InternalAxiosRequestConfig, AxiosError } from 'axios';
import { API_BASE_URL } from '../../../build/constants';
import { ElMessage } from 'element-plus'; // 如果你用 Element Plus，否则换成你的 UI 库

// 创建 Axios 实例
const axiosInstance: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
});

// 请求拦截器
axiosInstance.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    // 可添加 token
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error: AxiosError) => {
    return Promise.reject(error);
  }
);

// 响应拦截器（含异常统一处理）
axiosInstance.interceptors.response.use(
  (response) => {
    // 根据后端数据结构调整，例如 response.data.code === 200
    return response.data;
  },
  (error: AxiosError) => {
    let message = '请求失败';

    if (error.response) {
      // 服务器返回了错误状态码
      const status = error.response.status;
      switch (status) {
        case 400:
          message = '请求参数错误';
          break;
        case 401:
          message = '未授权，请登录';
          // 可跳转登录页
          // router.push('/login');
          break;
        case 403:
          message = '拒绝访问';
          break;
        case 404:
          message = '请求地址不存在';
          break;
        case 500:
          message = '服务器内部错误';
          break;
        default:
          message = `请求失败 (${status})`;
      }
    } else if (error.request) {
      // 网络错误 or 超时
      message = '网络连接失败，请检查网络';
    } else {
      // 其他错误
      message = error.message || '未知错误';
    }

    // 统一提示用户
    ElMessage.error(message);

    return Promise.reject(error);
  }
);

export default axiosInstance;