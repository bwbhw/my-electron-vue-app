/*
 * @Author: renlv
 * 
 * Copyright (c) 2025 by 用户/公司名, All Rights Reserved. 
 * @Date: 2025-12-25 10:19:37
 * @Description: 
 * @FilePath: \my-electron-vue-app\src\renderer\router\index.ts
 * @LastEditors: renlv
 * @LastEditTime: 2025-12-25 10:19:54
 */
import { createRouter, createWebHashHistory } from 'vue-router';
import HomeView from '../views/HomeView.vue';

export default createRouter({
  history: createWebHashHistory(),
  routes: [{ path: '/', component: HomeView }]
});