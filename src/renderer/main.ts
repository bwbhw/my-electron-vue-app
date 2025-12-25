/*
 * @Author: renlv
 * 
 * Copyright (c) 2025 by 用户/公司名, All Rights Reserved. 
 * @Date: 2025-12-25 10:18:18
 * @Description: 
 * @FilePath: \my-electron-vue-app\src\renderer\main.ts
 * @LastEditors: renlv
 * @LastEditTime: 2025-12-25 10:18:38
 */
import { createApp } from 'vue';
import App from './App.vue';
import router from './router';
import pinia from './stores';

const app = createApp(App);
app.use(router);
app.use(pinia);
app.mount('#app');