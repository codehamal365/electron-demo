# Electron Demo 项目

一个集成了常见技术栈的 Electron 演示项目，适合快速入门学习。

## 🚀 技术栈

- **Electron**: 跨平台桌面应用框架
- **TypeScript**: 类型安全的 JavaScript 超集
- **React**: UI 组件化框架
- **Tailwind CSS**: 原子化 CSS 框架
- **Webpack**: 模块打包工具
- **Electron Builder**: 应用打包工具

## 📁 项目结构

```
electron-demo/
├── src/
│   ├── main/              # Electron 主进程
│   │   ├── main.ts        # 主进程入口
│   │   └── preload.ts     # 预加载脚本
│   └── renderer/          # 渲染进程 (React)
│       ├── App.tsx        # React 应用组件
│       ├── index.tsx      # 渲染进程入口
│       ├── index.html     # HTML 模板
│       └── styles.css     # 样式文件
├── dist/                  # 构建输出目录
├── release/               # 打包输出目录
├── assets/                # 静态资源
├── webpack.config.js      # 渲染进程 Webpack 配置
├── webpack.main.config.js # 主进程 Webpack 配置
├── webpack.preload.config.js # 预加载脚本 Webpack 配置
├── tsconfig.json          # TypeScript 配置
├── tailwind.config.js     # Tailwind CSS 配置
├── postcss.config.js      # PostCSS 配置
└── package.json           # 项目配置
```

## 🛠️ 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 开发模式运行

```bash
npm run dev
```

这个命令会同时启动：
- 主进程构建 (watch 模式)
- 预加载脚本构建 (watch 模式)
- 渲染进程开发服务器 (http://localhost:3000)

### 3. 构建应用

```bash
# 构建所有部分
npm run build

# 或者单独构建
npm run build:main      # 构建主进程
npm run build:preload   # 构建预加载脚本
npm run build:renderer  # 构建渲染进程
```

### 4. 运行应用

```bash
npm start
```

### 5. 打包应用

```bash
# 打包当前平台
npm run dist

# 仅生成打包目录 (不生成安装包)
npm run dist:dir

# 指定平台打包
npm run dist:mac    # macOS
npm run dist:win    # Windows
npm run dist:linux  # Linux
```

## 🔧 核心功能演示

### 1. IPC 通信

主进程和渲染进程之间的通信示例：
- `get-app-info`: 获取应用信息
- `show-open-dialog`: 显示打开文件对话框
- `show-save-dialog`: 显示保存文件对话框
- `show-message-box`: 显示消息框

### 2. 原生菜单

应用包含完整的原生菜单：
- 文件菜单 (打开、保存、退出)
- 编辑菜单 (撤销、复制、粘贴等)
- 视图菜单 (刷新、开发者工具)
- 窗口菜单 (最小化、最大化)

### 3. 系统托盘

应用在系统托盘显示图标，支持：
- 点击托盘图标显示/隐藏窗口
- 右键菜单操作
- 应用状态提示

### 4. 无边框窗口

使用自定义标题栏，支持拖拽移动窗口。

## 📖 开发指南

### 主进程开发

主进程文件位于 `src/main/main.ts`，主要功能包括：
- 创建和管理窗口
- 处理系统事件
- 实现 IPC 通信处理器
- 创建系统托盘和菜单

### 渲染进程开发

渲染进程使用 React + TypeScript，位于 `src/renderer/` 目录：
- `App.tsx`: 主要 UI 组件
- `styles.css`: Tailwind CSS 样式
- `index.tsx`: React 入口点

### 类型定义

在 `src/main/preload.ts` 中定义了渲染进程可访问的 API 类型：

```typescript
interface ElectronAPI {
  getAppInfo: () => Promise<AppInfo>;
  showOpenDialog: (options: Electron.OpenDialogOptions) => Promise<Electron.OpenDialogReturnValue>;
  showSaveDialog: (options: Electron.SaveDialogOptions) => Promise<Electron.SaveDialogReturnValue>;
  showMessageBox: (options: Electron.MessageBoxOptions) => Promise<Electron.MessageBoxReturnValue>;
  onUpdateCounter: (callback: (value: number) => void) => () => void;
}
```

在 `src/renderer/global.d.ts` 中声明全局类型（需要创建）：

```typescript
declare global {
  interface Window {
    electronAPI: ElectronAPI;
  }
}
```

## 🎨 样式系统

项目使用 Tailwind CSS 进行样式开发：
- 配置文件：`tailwind.config.js`
- PostCSS 配置：`postcss.config.js`
- 样式入口：`src/renderer/styles.css`

### 自定义样式

在 `src/renderer/styles.css` 中添加自定义样式：

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

/* 自定义组件 */
.custom-button {
  @apply px-4 py-2 bg-purple-600 text-white rounded-lg;
}
```

## 🔨 调试技巧

### 1. 开发者工具

- **快捷键**: `Cmd/Ctrl + Shift + I`
- **主进程调试**: 在 `main.ts` 中添加 `console.log`
- **渲染进程调试**: 使用浏览器开发者工具

### 2. 热重载

开发模式下支持热重载：
- 修改主进程代码会自动重启应用
- 修改渲染进程代码会自动刷新页面

### 3. 调试 IPC

在主进程的 IPC 处理器中添加日志：

```typescript
ipcMain.handle('get-app-info', async () => {
  console.log('获取应用信息');
  return { name: app.getName(), version: app.getVersion() };
});
```

## 📦 打包配置

### Electron Builder 配置

在 `package.json` 的 `build` 字段中配置：

```json
{
  "build": {
    "appId": "com.example.electrondemo",
    "productName": "Electron Demo",
    "directories": {
      "output": "release"
    },
    "mac": {
      "target": ["dmg", "zip"],
      "icon": "assets/icon.icns"
    },
    "win": {
      "target": ["nsis", "portable"],
      "icon": "assets/icon.ico"
    },
    "linux": {
      "target": ["AppImage", "deb"],
      "category": "Development"
    }
  }
}
```

### 自定义图标

需要准备不同格式的图标：
- **macOS**: `.icns` 文件 (推荐 512x512)
- **Windows**: `.ico` 文件 (推荐 256x256)
- **Linux**: `.png` 文件 (推荐 512x512)

## 🐛 常见问题

### 1. Electron 安装失败

如果 Electron 安装失败，可以尝试：
```bash
# 使用淘宝镜像
npm config set electron_mirror https://npmmirror.com/mirrors/electron/
npm install
```

### 2. 端口冲突

如果 3000 端口被占用，修改 `webpack.config.js` 中的 `devServer.port`。

### 3. 构建错误

清理构建缓存：
```bash
rm -rf dist/ node_modules/.cache/
npm run build
```

### 4. 打包失败

确保已安装所有依赖：
```bash
npm install
npm run build
```

## 📚 学习资源

- [Electron 官方文档](https://www.electronjs.org/docs/latest)
- [TypeScript 官方文档](https://www.typescriptlang.org/docs/)
- [React 官方文档](https://react.dev/)
- [Tailwind CSS 官方文档](https://tailwindcss.com/docs)
- [Electron Builder 文档](https://www.electron.build/)

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📄 许可证

MIT License

---

**注意**: 这是一个演示项目，用于学习 Electron 开发。实际生产项目中需要考虑安全性、性能优化等更多因素。