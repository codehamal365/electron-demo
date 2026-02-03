# Electron 快速入门指南

本指南将帮助你快速上手这个 Electron 演示项目。

## 🎯 目标读者

- 想要学习 Electron 开发的初学者
- 需要快速搭建 Electron 项目模板的开发者
- 想要了解 TypeScript + React + Tailwind CSS 集成的开发者

## 📋 前置要求

在开始之前，请确保你的电脑上已安装：

1. **Node.js** (推荐 v18 或更高版本)
   ```bash
   node --version
   npm --version
   ```

2. **Git** (可选，用于版本控制)
   ```bash
   git --version
   ```

## 🚀 五分钟快速开始

### 步骤 1: 克隆或下载项目

如果你已经下载了项目，跳过此步。否则：

```bash
git clone <repository-url>
cd electron-demo
```

### 步骤 2: 安装依赖

```bash
npm install
```

这个过程可能需要 2-5 分钟，取决于你的网络速度。

### 步骤 3: 启动开发模式

```bash
npm run dev
```

你会看到类似这样的输出：

```
[main]  webpack 5.97.1 compiled successfully
[preload] webpack 5.97.1 compiled successfully
[renderer]  webpack 5.97.1 compiled successfully
[renderer]  Server running at http://localhost:3000
```

### 步骤 4: 查看应用

应用会自动启动，你会看到一个现代化的 Electron 应用界面，包含：

- 应用信息展示
- IPC 通信示例（计数器）
- 原生对话框演示
- 技术栈特性展示

### 步骤 5: 探索功能

尝试以下操作：
1. 点击 `+1` 和 `-1` 按钮，观察计数器变化
2. 点击 `打开文件对话框`，选择文件
3. 点击 `保存文件对话框`，选择保存位置
4. 点击 `消息框`，查看系统消息框
5. 按 `Cmd/Ctrl + Shift + I` 打开开发者工具

## 📁 项目文件说明

### 核心文件

| 文件 | 说明 |
|------|------|
| `src/main/main.ts` | Electron 主进程入口 |
| `src/main/preload.ts` | 预加载脚本，安全暴露 API |
| `src/renderer/App.tsx` | React 应用主组件 |
| `src/renderer/index.tsx` | 渲染进程入口 |
| `src/renderer/index.html` | HTML 模板 |
| `src/renderer/styles.css` | Tailwind CSS 样式 |

### 配置文件

| 文件 | 说明 |
|------|------|
| `package.json` | 项目配置和脚本 |
| `tsconfig.json` | TypeScript 配置 |
| `webpack.config.js` | 渲染进程 Webpack 配置 |
| `webpack.main.config.js` | 主进程 Webpack 配置 |
| `webpack.preload.config.js` | 预加载脚本 Webpack 配置 |
| `tailwind.config.js` | Tailwind CSS 配置 |
| `postcss.config.js` | PostCSS 配置 |

## 🔧 常用命令

### 开发相关

```bash
# 启动开发模式（推荐）
npm run dev

# 单独启动主进程（watch 模式）
npm run dev:main

# 单独启动预加载脚本（watch 模式）
npm run dev:preload

# 单独启动渲染进程开发服务器
npm run dev:renderer

# 运行已构建的应用
npm start
```

### 构建相关

```bash
# 构建所有部分
npm run build

# 单独构建
npm run build:main      # 主进程
npm run build:preload   # 预加载脚本
npm run build:renderer  # 渲染进程
```

### 打包相关

```bash
# 打包当前平台（生成安装包）
npm run dist

# 仅生成打包目录（不生成安装包）
npm run dist:dir

# 指定平台打包
npm run dist:mac    # macOS
npm run dist:win    # Windows
npm run dist:linux  # Linux
```

## 🎨 理解项目架构

### Electron 架构

Electron 应用由两个主要进程组成：

```
┌─────────────────────────────────────┐
│          Electron 应用               │
├─────────────────────────────────────┤
│  主进程 (Main Process)               │
│  - 创建和管理窗口                    │
│  - 处理系统事件                      │
│  - 访问操作系统 API                   │
│  - 运行 Node.js                       │
├─────────────────────────────────────┤
│  预加载脚本 (Preload Script)         │
│  - 安全地暴露 API 给渲染进程          │
│  - 桥接主进程和渲染进程               │
├─────────────────────────────────────┤
│  渲染进程 (Renderer Process)         │
│  - 运行在沙箱环境中                   │
│  - 负责 UI 渲染                       │
│  - 不能直接访问 Node.js API           │
└─────────────────────────────────────┘
```

### IPC 通信流程

```
渲染进程 → 预加载脚本 → 主进程 → 预加载脚本 → 渲染进程
```

## 📝 代码示例解析

### 1. 主进程 IPC 处理器

```typescript
// src/main/main.ts
ipcMain.handle('get-app-info', async () => {
  return {
    name: app.getName(),
    version: app.getVersion(),
    platform: process.platform,
  };
});
```

### 2. 预加载脚本暴露 API

```typescript
// src/main/preload.ts
contextBridge.exposeInMainWorld('electronAPI', {
  getAppInfo: () => ipcRenderer.invoke('get-app-info'),
});
```

### 3. 渲染进程调用 API

```typescript
// src/renderer/App.tsx
const fetchAppInfo = async () => {
  const info = await window.electronAPI.getAppInfo();
  setAppInfo(info);
};
```

## 🔍 调试技巧

### 1. 使用开发者工具

- **快捷键**: `Cmd/Ctrl + Shift + I`
- **菜单**: 查看 → 切换开发者工具

### 2. 查看控制台日志

在开发者工具的 Console 标签页查看：
- 渲染进程日志
- 网络请求
- 错误信息

### 3. 查看网络请求

在开发者工具的 Network 标签页查看：
- API 请求
- 资源加载

### 4. 查看源代码

在开发者工具的 Sources 标签页查看：
- 渲染进程源代码
- 断点调试

## 🛠️ 自定义开发

### 1. 添加新功能

在 `App.tsx` 中添加新组件：

```tsx
// src/renderer/App.tsx
const NewFeature: React.FC = () => {
  return (
    <div className="bg-slate-800 rounded-lg p-4">
      <h3>新功能</h3>
      <p>这里是新功能的内容</p>
    </div>
  );
};
```

### 2. 添加新 IPC 通信

在主进程中添加新的 IPC 处理器：

```typescript
// src/main/main.ts
ipcMain.handle('get-system-info', async () => {
  return {
    platform: process.platform,
    arch: process.arch,
    version: process.version,
  };
});
```

在预加载脚本中暴露：

```typescript
// src/main/preload.ts
contextBridge.exposeInMainWorld('electronAPI', {
  getSystemInfo: () => ipcRenderer.invoke('get-system-info'),
});
```

在渲染进程中调用：

```typescript
// src/renderer/App.tsx
const fetchSystemInfo = async () => {
  const info = await window.electronAPI.getSystemInfo();
  console.log(info);
};
```

### 3. 修改样式

在 `src/renderer/styles.css` 中添加自定义样式：

```css
/* 自定义按钮样式 */
.btn-primary {
  @apply bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 px-4 rounded;
}
```

## 📦 打包发布

### 准备图标

创建图标文件：
- **macOS**: `assets/icon.icns` (512x512)
- **Windows**: `assets/icon.ico` (256x256)
- **Linux**: `assets/icon.png` (512x512)

### 打包步骤

1. **构建应用**:
   ```bash
   npm run build
   ```

2. **打包应用**:
   ```bash
   npm run dist
   ```

3. **查看输出**:
   - 安装包在 `release/` 目录
   - 不同平台有不同的安装包格式

### 打包配置说明

在 `package.json` 的 `build` 字段中配置：

```json
{
  "build": {
    "appId": "com.example.electrondemo",  // 应用唯一标识
    "productName": "Electron Demo",       // 应用名称
    "directories": {
      "output": "release"                 // 输出目录
    },
    "mac": {
      "target": ["dmg", "zip"],           // 打包格式
      "icon": "assets/icon.icns"          // 图标
    }
  }
}
```

## 🐛 常见问题

### Q: 为什么我的应用没有显示？

**A**: 检查控制台是否有错误，确保所有依赖都已正确安装。

### Q: 如何修改应用标题？

**A**: 修改 `src/renderer/index.html` 中的 `<title>` 标签。

### Q: 如何添加新的页面？

**A**: 在 `src/renderer/` 目录下创建新的 React 组件，然后在 `App.tsx` 中导入使用。

### Q: 如何修改端口号？

**A**: 修改 `webpack.config.js` 中的 `devServer.port`。

### Q: 打包失败怎么办？

**A**:
1. 确保已运行 `npm run build`
2. 检查 `assets/` 目录下是否有图标文件
3. 查看错误日志，根据提示修复

## 📚 进阶学习

### 1. 学习 Electron 核心概念

- 主进程 vs 渲染进程
- IPC 通信机制
- 系统托盘和菜单
- 文件系统操作
- 进程间通信

### 2. 学习 TypeScript

- 类型定义
- 接口和类型
- 泛型
- 高级类型

### 3. 学习 React

- 组件和 Props
- State 和 Hooks
- 事件处理
- 条件渲染和列表渲染

### 4. 学习 Tailwind CSS

- 原子化 CSS 概念
- 响应式设计
- 自定义主题
- 组件样式

## 🎉 总结

你已经成功运行了一个完整的 Electron 演示项目！现在你可以：

1. ✅ 运行开发模式
2. ✅ 理解项目结构
3. ✅ 添加新功能
4. ✅ 打包应用

接下来，尝试：
- 修改 UI 样式
- 添加新的 IPC 通信
- 集成其他库（如数据库、网络请求）
- 发布你的应用

祝你学习愉快！🚀