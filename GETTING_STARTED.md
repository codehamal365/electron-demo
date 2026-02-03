# Electron Demo 项目 - 快速开始

## 🎉 项目创建完成！

你已经成功创建了一个集成了常见技术栈的 Electron 演示项目。

## 📦 已集成的技术栈

- ✅ **Electron** - 跨平台桌面应用框架
- ✅ **TypeScript** - 类型安全的 JavaScript 超集
- ✅ **React** - UI 组件化框架
- ✅ **Tailwind CSS** - 原子化 CSS 框架
- ✅ **Webpack** - 模块打包工具
- ✅ **Electron Builder** - 应用打包工具

## 📁 创建的文件

### 核心配置文件
- `package.json` - 项目配置和脚本
- `tsconfig.json` - TypeScript 配置
- `webpack.config.js` - 渲染进程 Webpack 配置
- `webpack.main.config.js` - 主进程 Webpack 配置
- `webpack.preload.config.js` - 预加载脚本 Webpack 配置
- `tailwind.config.js` - Tailwind CSS 配置
- `postcss.config.js` - PostCSS 配置
- `.gitignore` - Git 忽略文件

### 源代码文件
- `src/main/main.ts` - Electron 主进程入口
- `src/main/preload.ts` - 预加载脚本
- `src/renderer/App.tsx` - React 应用主组件
- `src/renderer/index.tsx` - 渲染进程入口
- `src/renderer/index.html` - HTML 模板
- `src/renderer/styles.css` - Tailwind CSS 样式
- `src/renderer/global.d.ts` - 全局类型定义

### 文档文件
- `README.md` - 项目说明文档
- `QUICKSTART.md` - 快速入门指南
- `PROJECT_STRUCTURE.md` - 项目结构说明
- `GETTING_STARTED.md` - 本文件

### 工具文件
- `test-setup.js` - 项目配置检查脚本
- `start.sh` - 启动脚本 (macOS/Linux)

### 静态资源
- `assets/icon.png` - 应用图标

## 🚀 立即开始

### 1. 安装依赖

```bash
npm install
```

### 2. 启动开发模式

```bash
npm run dev
```

这个命令会同时启动：
- 主进程构建 (watch 模式)
- 预加载脚本构建 (watch 模式)
- 渲染进程开发服务器 (http://localhost:3000)

### 3. 运行应用

```bash
npm start
```

### 4. 构建应用

```bash
npm run build
```

### 5. 打包应用

```bash
npm run dist
```

## 🎯 核心功能演示

### 1. 应用信息展示
- 显示应用名称、版本和平台信息
- 自动获取并展示系统信息

### 2. IPC 通信示例
- 计数器功能，展示主进程和渲染进程通信
- 实时更新计数器值

### 3. 原生对话框
- 打开文件对话框
- 保存文件对话框
- 消息框

### 4. 系统托盘
- 点击托盘图标显示/隐藏窗口
- 右键菜单操作
- 应用状态提示

### 5. 原生菜单
- 文件菜单 (打开、保存、退出)
- 编辑菜单 (撤销、复制、粘贴等)
- 视图菜单 (刷新、开发者工具)
- 窗口菜单 (最小化、最大化)

## 📖 文档导航

### 快速入门
- **[QUICKSTART.md](QUICKSTART.md)** - 5分钟快速上手指南
- **[README.md](README.md)** - 完整的项目说明文档

### 项目结构
- **[PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md)** - 详细的项目结构说明

### 检查项目状态
```bash
node test-setup.js
```

## 🔧 常用命令速查

| 命令 | 说明 |
|------|------|
| `npm install` | 安装依赖 |
| `npm run dev` | 启动开发模式 |
| `npm run dev:main` | 仅启动主进程 |
| `npm run dev:preload` | 仅启动预加载脚本 |
| `npm run dev:renderer` | 仅启动渲染进程 |
| `npm start` | 运行已构建的应用 |
| `npm run build` | 构建所有部分 |
| `npm run build:main` | 仅构建主进程 |
| `npm run build:preload` | 仅构建预加载脚本 |
| `npm run build:renderer` | 仅构建渲染进程 |
| `npm run dist` | 打包当前平台 |
| `npm run dist:mac` | 打包 macOS |
| `npm run dist:win` | 打包 Windows |
| `npm run dist:linux` | 打包 Linux |

## 🎨 项目特性

### 现代化技术栈
- 使用最新的 Electron 40.0.0
- TypeScript 5.7.3 提供类型安全
- React 19.0.0 组件化开发
- Tailwind CSS 3.4.17 原子化样式

### 开发体验
- 热重载支持
- 类型提示和自动补全
- 开发者工具集成
- 简单的构建和打包流程

### 生产就绪
- Electron Builder 集成
- 多平台支持 (macOS, Windows, Linux)
- 自定义图标支持
- 完整的打包配置

## 🛠️ 自定义开发

### 添加新功能
1. 在 `src/renderer/App.tsx` 中添加新组件
2. 在 `src/main/main.ts` 中添加新的 IPC 处理器
3. 在 `src/main/preload.ts` 中暴露新的 API

### 修改样式
1. 修改 `tailwind.config.js` 自定义主题
2. 在 `src/renderer/styles.css` 中添加自定义样式
3. 使用 Tailwind CSS 类名

### 添加新页面
1. 创建新的 React 组件文件
2. 在 `App.tsx` 中导入和使用
3. 添加路由（如果需要）

## 📦 打包发布

### 准备图标
- **macOS**: `assets/icon.icns` (512x512)
- **Windows**: `assets/icon.ico` (256x256)
- **Linux**: `assets/icon.png` (512x512)

### 打包步骤
1. `npm run build` - 构建应用
2. `npm run dist` - 打包应用
3. 查看 `release/` 目录获取安装包

## 🐛 常见问题

### Q: 如何打开开发者工具？
**A**: 按 `Cmd/Ctrl + Shift + I` 或查看菜单 "视图" → "切换开发者工具"

### Q: 如何修改应用标题？
**A**: 修改 `src/renderer/index.html` 中的 `<title>` 标签

### Q: 端口被占用怎么办？
**A**: 修改 `webpack.config.js` 中的 `devServer.port`

### Q: 打包失败怎么办？
**A**:
1. 确保已运行 `npm run build`
2. 检查 `assets/` 目录下是否有图标文件
3. 查看错误日志，根据提示修复

## 📚 进阶学习

### Electron 核心概念
- 主进程 vs 渲染进程
- IPC 通信机制
- 系统托盘和菜单
- 文件系统操作

### TypeScript
- 类型定义和接口
- 泛型和高级类型
- 类型推断和类型守卫

### React
- 组件和 Props
- State 和 Hooks
- 事件处理和条件渲染

### Tailwind CSS
- 原子化 CSS 概念
- 响应式设计
- 自定义主题

## 🎉 总结

你已经成功创建了一个完整的 Electron 演示项目！这个项目包含了：

1. ✅ **完整的项目结构** - 清晰的目录组织
2. ✅ **现代化技术栈** - TypeScript + React + Tailwind CSS
3. ✅ **丰富的功能演示** - IPC 通信、系统托盘、原生菜单
4. ✅ **详细的文档** - 快速入门、项目结构、使用指南
5. ✅ **开发工具** - 热重载、类型检查、打包工具

现在你可以：
- 运行 `npm run dev` 开始开发
- 阅读文档学习 Electron 开发
- 添加新功能和自定义样式
- 打包发布你的应用

祝你开发愉快！🚀

---

**需要帮助？**
- 查看 [QUICKSTART.md](QUICKSTART.md) 获取快速入门指南
- 查看 [README.md](README.md) 获取完整文档
- 查看 [PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md) 了解项目结构