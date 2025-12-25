my-electron-vue-app/
│
├── electron-main/                     ← 【主进程代码目录】（Node.js 环境）
│   └── main.ts                        # 创建窗口、托盘、IPC 主监听、生命周期管理
│
├── src/                               ← 【前端源码总根目录】
│   │
│   ├── common/                        ← 【共享通用代码目录】✅（关键补充！）
│   │   ├── types/                     # 全局 TypeScript 类型定义（如 User, ApiResponse）
│   │   ├── utils/                     # 与平台无关的纯函数工具（如 dateUtils, stringHelpers）
│   │   ├── constants/                 # 前端业务常量（如 STATUS_MAP, ROUTE_NAMES）
│   │   └── validators/                # 表单校验、数据验证逻辑
│   │   # 💡 特点：不依赖 Vue、Electron、DOM，可被任何模块安全 import
│   │
│   ├── preload/                       ← 【预加载脚本】（安全桥梁，混合环境）
│   │   └── index.ts                   # 使用 contextBridge 暴露 API 给渲染器
│   │
│   ├── renderer/                      ← 【渲染器专属代码】（纯浏览器环境）
│   │   ├── main.ts                    # Vue 应用入口
│   │   ├── App.vue                    # 根组件
│   │   │
│   │   ├── composables/               ← 【组合式函数目录】✅（Vue 3 核心模式）
│   │   │   ├── useFileSave.ts         # 封装文件保存逻辑（调用 window.electronAPI）
│   │   │   ├── useApi.ts              # 封装通用 API 调用（基于 axios）
│   │   │   └── useLocalStorage.ts     # 响应式 localStorage 封装
│   │   │   # 💡 特点：使用 Composition API (ref, computed, onMounted 等)，提供可复用逻辑
│   │   │
│   │   ├── router/                    # 路由配置
│   │   ├── stores/                    # Pinia 状态管理
│   │   ├── views/                     # 页面级组件
│   │   ├── components/                # 通用 UI 组件
│   │   └── assets/                    # 静态资源（图片、样式等）
│   │
│   ├── platform/                      ← 【平台适配层】（隔离 Electron/Web 差异）
│   │   └── electron/
│   │       └── fileService.ts         # 仅通过 window.electronAPI 调用，不 import electron
│   │
│   ├── plugins/                       ← 【插件/第三方库配置】
│   │   └── axios.ts                   # Axios 实例 + 拦截器 + 异常处理
│   │
│   └── global.d.ts                    # 全局类型声明（如 window.electronAPI）
│
├── build/                             ← 【构建 & 共享配置】
│   └── constants.ts                   # 主进程 & 渲染器共享常量（如 DEV_SERVER_PORT）
│
├── public/                            ← 【静态资源】（直接复制，不构建）
│   └── logo.png
│
├── out/                               ← 【构建输出目录】（自动生成）
│   ├── main/
│   ├── preload/
│   └── renderer/
│
├── electron.vite.config.ts            ← Electron-Vite 构建配置
├── package.json
├── tsconfig.json
└── index.html                         ← 渲染器 HTML 入口