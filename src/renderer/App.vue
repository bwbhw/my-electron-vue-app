<!--
 * @Author: renlv
 * 
 * Copyright (c) 2025 by 用户/公司名, All Rights Reserved. 
 * @Date: 2025-12-25 10:18:52
 * @Description: 
 * @FilePath: \my-electron-vue-app\src\renderer\App.vue
 * @LastEditors: renlv
 * @LastEditTime: 2025-12-25 10:19:11
-->
<template>
  <div style="padding: 20px">
    <h1>多平台 Vue + Electron 应用</h1>
    <p>当前平台: {{ __PLATFORM__ }}</p>
    <router-view />
  </div>
</template>

<script setup lang="ts">
// __PLATFORM__ 由 Vite define 注入
</script>