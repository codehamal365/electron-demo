# 项目结构说明

## 📁 目录结构

```
electron-demo/
├── src/                          # 源代码目录
│   ├── main/                     # Electron 主进程
│   │   ├── main.ts              # 主进程入口，负责应用生命周期、窗口管理、IPC通信
│   │   └── preload.ts           # 预加载脚本，安全地暴露 API 给渲染进程
│   └── renderer/                # 渲染进程 (React)
│       ├── App.tsx              # React 应用主组件
│       ├── index.tsx            # 渲染进程入口
│       ├── index.html           # HTML 模板
│       ├── styles.css           # Tailwind CSS 样式
│       └── global.d.ts          # 全局类型定义
├── dist/                        # 构建输出目录 (自动生成)
│   ├── main/                    # 主进程构建输出
│   │   ├── main.js             # 主进程入口文件
│   │   └── preload.js          # 预加载脚本文件
│   └── renderer/               # 渲染进程构建输出
│       ├── index.html          # 渲染后的 HTML
│       └── renderer.js         # 渲染进程 JavaScript
├── release/                     # 打包输出目录 (自动生成)
├── assets/                      # 静态资源
│   ├── icon.png                # 应用图标 (Linux)
│   ├── icon.icns               # 应用图标 (macOS)
│   └── icon.ico                # 应用图标 (Windows)
├── node_modules/                # 依赖包 (自动生成)
├── .gitignore                   # Git 忽略文件
├── package.json                 # 项目配置和脚本
├── tsconfig.json                # TypeScript 配置
├── webpack.config.js            # 渲染进程 Webpack 配置
├── webpack.main.config.js       # 主进程 Webpack 配置
├── webpack.preload.config.js    # 预加载脚本 Webpack 配置
├── tailwind.config.js           # Tailwind CSS 配置
├── postcss.config.js            # PostCSS 配置
├── README.md                    # 项目说明文档
├── QUICKSTART.md                # 快速入门指南
├── PROJECT_STRUCTURE.md         # 本文件
├── test-setup.js                # 项目配置检查脚本
└── start.sh                     # 启动脚本 (macOS/Linux)
```

## 📄 文件详细说明

### 源代码文件

#### `src/main/main.ts`
- **作用**: Electron 主进程入口
- **功能**:
  - 创建和管理应用窗口
  - 处理系统事件（激活、关闭等）
  - 实现 IPC 通信处理器
  - 创建系统托盘和应用菜单
  - 处理原生对话框

#### `src/main/preload.ts`
- **作用**: 预加载脚本
- **功能**:
  - 使用 `contextBridge` 安全地暴露 API 给渲染进程
  - 桥接主进程和渲染进程的 IPC 通信
  - 提供类型安全的 API 接口

#### `src/renderer/App.tsx`
- **作用**: React 应用主组件
- **功能**:
  - 展示应用信息
  - IPC 通信示例（计数器）
  - 原生对话框演示
  - 技术栈特性展示
  - 现代化 UI 设计

#### `src/renderer/index.tsx`
- **作用**: 渲染进程入口
- **功能**:
  - 使用 `ReactDOM.createRoot` 渲染 React 应用
  - 导入样式文件

#### `src/renderer/index.html`
- **作用**: HTML 模板
- **功能**:
  - 提供基本的 HTML 结构
  - 引入 Tailwind CSS CDN（开发环境）
  - 定义根元素用于 React 渲染

#### `src/renderer/styles.css`
- **作用**: Tailwind CSS 样式文件
- **功能**:
  - 导入 Tailwind 指令
  - 自定义滚动条样式
  - 禁用默认拖拽行为
  - 定义无边框窗口的拖拽区域

#### `src/renderer/global.d.ts`
- **作用**: 全局类型定义
- **功能**:
  - 定义 `AppInfo` 接口
  - 定义 `ElectronAPI` 接口
  - 扩展 `Window` 接口
  - 扩展 Electron 类型

### 配置文件

#### `package.json`
- **作用**: 项目配置和脚本
- **关键字段**:
  - `scripts`: 开发、构建、打包命令
  - `devDependencies`: 开发依赖
  - `dependencies`: 生产依赖
  - `build`: Electron Builder 配置

#### `tsconfig.json`
- **作用**: TypeScript 配置
- **关键配置**:
  - `target`: ES2020
  - `module`: commonjs
  - `jsx`: react-jsx
  - `outDir`: ./dist
  - `rootDir`: ./src

#### `webpack.config.js`
- **作用**: 渲染进程 Webpack 配置
- **关键配置**:
  - 入口: `./src/renderer/index.tsx`
  - 输出: `./dist/renderer`
  - 使用 `ts-loader` 处理 TypeScript
  - 使用 `css-loader` 和 `postcss-loader` 处理 CSS
  - 使用 `HtmlWebpackPlugin` 生成 HTML

#### `webpack.main.config.js`
- **作用**: 主进程 Webpack 配置
- **关键配置**:
  - 入口: `./src/main/main.ts`
  - 输出: `./dist/main`
  - 目标: `electron-main`

#### `webpack.preload.config.js`
- **作用**: 预加载脚本 Webpack 配置
- **关键配置**:
  - 入口: `./src/main/preload.ts`
  - 输出: `./dist/main`
  - 目标: `electron-preload`

#### `tailwind.config.js`
- **作用**: Tailwind CSS 配置
- **关键配置**:
  - `content`: 指定扫描的文件
  - `theme`: 自定义主题
  - `plugins`: 插件配置

#### `postcss.config.js`
- **作用**: PostCSS 配置
- **关键配置**:
  - 使用 `tailwindcss` 插件
  - 使用 `autoprefixer` 插件

### 文档文件

#### `README.md`
- **作用**: 项目说明文档
- **内容**:
  - 技术栈介绍
  - 项目结构说明
  - 快速开始指南
  - 核心功能演示
  - 开发指南
  - 调试技巧
  - 打包配置
  - 常见问题

#### `QUICKSTART.md`
- **作用**: 快速入门指南
- **内容**:
  - 前置要求
  - 五分钟快速开始
  - 常用命令
  - 项目架构理解
  - 代码示例解析
  - 调试技巧
  - 自定义开发
  - 打包发布

#### `PROJECT_STRUCTURE.md`
- **作用**: 项目结构说明（本文件）
- **内容**:
  - 目录结构
  - 文件详细说明
  - 架构图

### 工具文件

#### `test-setup.js`
- **作用**: 项目配置检查脚本
- **功能**:
  - 检查必要文件是否存在
  - 验证配置文件格式
  - 检查目录结构
  - 提供项目状态报告

#### `start.sh`
- **作用**: 启动脚本 (macOS/Linux)
- **功能**:
  - 自动检测依赖和构建状态
  - 提供交互式菜单
  - 简化启动流程

## 🔗 数据流向

```
┌─────────────────────────────────────────────────────────────┐
│                     Electron 应用架构                         │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  ┌─────────────────────────────────────────────────────┐    │
│  │                 主进程 (Main Process)                │    │
│  │  ┌──────────────────────────────────────────────┐  │    │
│  │  │  src/main/main.ts                           │  │    │
│  │  │  - 创建窗口                                 │  │    │
│  │  │  - 管理应用生命周期                         │  │    │
│  │  │  - IPC 处理器                               │  │    │
│  │  │  - 系统托盘和菜单                           │  │    │
│  │  └──────────────────────────────────────────────┘  │    │
│  └─────────────────────────────────────────────────────┘    │
│                           │                                   │
│                           │ IPC 通信                           │
│                           ▼                                   │
│  ┌─────────────────────────────────────────────────────┐    │
│  │              预加载脚本 (Preload Script)             │    │
│  │  ┌──────────────────────────────────────────────┐  │    │
│  │  │  src/main/preload.ts                         │  │    │
│  │  │  - 暴露安全 API                              │  │    │
│  │  │  - 桥接主进程和渲染进程                       │  │    │
│  │  └──────────────────────────────────────────────┘  │    │
│  └─────────────────────────────────────────────────────┘    │
│                           │                                   │
│                           │ contextBridge                     │
│                           ▼                                   │
│  ┌─────────────────────────────────────────────────────┐    │
│  │            渲染进程 (Renderer Process)               │    │
│  │  ┌──────────────────────────────────────────────┐  │    │
│  │  │  src/renderer/App.tsx                        │  │    │
│  │  │  - React 组件                                │  │    │
│  │  │  - UI 渲染                                   │  │    │
│  │  │  - 调用 window.electronAPI                   │  │    │
│  │  └──────────────────────────────────────────────┘  │    │
│  └─────────────────────────────────────────────────────┘    │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

## 📊 构建流程

```
源代码 → Webpack 构建 → 输出文件 → Electron 运行
```

### 构建步骤

1. **主进程构建** (`webpack.main.config.js`)
   ```
   src/main/main.ts → dist/main/main.js
   ```

2. **预加载脚本构建** (`webpack.preload.config.js`)
   ```
   src/main/preload.ts → dist/main/preload.js
   ```

3. **渲染进程构建** (`webpack.config.js`)
   ```
   src/renderer/index.tsx → dist/renderer/renderer.js
   src/renderer/index.html → dist/renderer/index.html
   src/renderer/styles.css → dist/renderer/styles.css
   ```

## 🎯 核心概念

### 1. 主进程 (Main Process)
- 运行在 Node.js 环境中
- 可以访问所有 Node.js API
- 负责应用生命周期管理
- 创建和管理窗口
- 处理系统事件

### 2. 渲染进程 (Renderer Process)
- 运行在浏览器环境中
- 不能直接访问 Node.js API
- 负责 UI 渲染
- 通过预加载脚本与主进程通信

### 3. 预加载脚本 (Preload Script)
- 运行在渲染进程和主进程之间
- 使用 `contextBridge` 安全暴露 API
- 提供类型安全的接口

### 4. IPC 通信 (Inter-Process Communication)
- 主进程和渲染进程之间的通信机制
- 使用 `ipcMain` 和 `ipcRenderer`
- 支持同步和异步通信

## 🛠️ 开发工作流

### 开发模式
```
npm run dev
  ├── webpack.main.config.js (watch)
  ├── webpack.preload.config.js (watch)
  └── webpack.config.js (dev server)
```

### 生产构建
```
npm run build
  ├── webpack.main.config.js (production)
  ├── webpack.preload.config.js (production)
  └── webpack.config.js (production)
```

### 打包应用
```
npm run dist
  ├── npm run build
  └── electron-builder
```

## 📝 最佳实践

### 1. 代码组织
- 主进程代码保持简洁
- 渲染进程使用组件化开发
- 共享类型定义放在 `global.d.ts`

### 2. IPC 通信
- 使用 `invoke` 和 `handle` 进行异步通信
- 避免在预加载脚本中暴露过多 API
- 使用类型安全的接口

### 3. 样式开发
- 使用 Tailwind CSS 进行原子化开发
- 自定义样式放在 `styles.css`
- 避免内联样式

### 4. 错误处理
- 在 IPC 处理器中添加错误处理
- 在渲染进程中捕获异步错误
- 使用 `console.error` 记录错误

## 🔍 调试技巧

### 主进程调试
- 在 `main.ts` 中添加 `console.log`
- 使用 `npm start` 运行应用
- 查看终端输出

### 渲染进程调试
- 按 `Cmd/Ctrl + Shift + I` 打开开发者工具
- 在 Console 标签页查看日志
- 在 Sources 标签页设置断点

### IPC 调试
- 在主进程的 IPC 处理器中添加日志
- 在渲染进程的 API 调用前后添加日志
- 使用 `ipcRenderer.invoke` 的返回值

## 🚀 下一步

1. **学习 Electron 核心概念**
   - 阅读 `src/main/main.ts` 理解主进程
   - 阅读 `src/renderer/App.tsx` 理解渲染进程

2. **添加新功能**
   - 在 `App.tsx` 中添加新组件
   - 在 `main.ts` 中添加新的 IPC 处理器

3. **自定义样式**
   - 修改 `tailwind.config.js` 自定义主题
   - 在 `styles.css` 中添加自定义样式

4. **打包发布**
   - 准备应用图标
   - 运行 `npm run dist` 打包应用