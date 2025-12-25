<!--
 * @Author: renlv
 * 
 * Copyright (c) 2025 by 用户/公司名, All Rights Reserved. 
 * @Date: 2025-12-25 10:20:41
 * @Description: 
 * @FilePath: \my-electron-vue-app\src\renderer\views\HomeView.vue
 * @LastEditors: renlv
 * @LastEditTime: 2025-12-25 10:21:04
-->
<template>
  <div>
    <button @click="save">保存文件</button>
    <button v-if="__PLATFORM__ === 'electron'" @click="createTray">创建托盘</button>
  </div>
</template>

<script setup lang="ts">
import { fileService, trayService } from '../../platform';

const save = () => {
  fileService.save('Hello from ' + __PLATFORM__, 'test.txt');
};

const createTray = () => {
  trayService?.createTray?.();
};
</script>