import React, { useState, useEffect } from 'react';

const App: React.FC = () => {
  const [appInfo, setAppInfo] = useState<AppInfo | null>(null);
  const [counter, setCounter] = useState(0);
  const [message, setMessage] = useState('');

  useEffect(() => {
    // 获取应用信息
    const fetchAppInfo = async () => {
      try {
        const info = await window.electronAPI.getAppInfo();
        setAppInfo(info);
      } catch (error) {
        console.error('Failed to get app info:', error);
      }
    };

    fetchAppInfo();

    // 监听主进程消息
    const unsubscribe = window.electronAPI.onUpdateCounter((value) => {
      setCounter(value);
    });

    return () => {
      unsubscribe();
    };
  }, []);

  const handleShowOpenDialog = async () => {
    try {
      const result = await window.electronAPI.showOpenDialog({
        title: '选择文件',
        properties: ['openFile', 'multiSelections'],
      });
      if (!result.canceled) {
        setMessage(`选择了 ${result.filePaths.length} 个文件: ${result.filePaths.join(', ')}`);
      }
    } catch (error) {
      console.error('Failed to show open dialog:', error);
    }
  };

  const handleShowSaveDialog = async () => {
    try {
      const result = await window.electronAPI.showSaveDialog({
        title: '保存文件',
        defaultPath: 'example.txt',
        filters: [
          { name: 'Text Files', extensions: ['txt'] },
          { name: 'All Files', extensions: ['*'] },
        ],
      });
      if (!result.canceled) {
        setMessage(`文件将保存到: ${result.filePath}`);
      }
    } catch (error) {
      console.error('Failed to show save dialog:', error);
    }
  };

  const handleShowMessageBox = async () => {
    try {
      const result = await window.electronAPI.showMessageBox({
        type: 'info',
        title: '消息框',
        message: '这是一个消息框示例',
        detail: 'Electron 提供了丰富的原生对话框功能',
        buttons: ['确定', '取消'],
        defaultId: 0,
      });
      setMessage(`你点击了按钮: ${result.response === 0 ? '确定' : '取消'}`);
    } catch (error) {
      console.error('Failed to show message box:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <header className="text-center mb-12">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-4">
            Electron Demo
          </h1>
          <p className="text-slate-400 text-lg">
            集成了 TypeScript + React + Tailwind CSS 的现代化 Electron 应用
          </p>
        </header>

        {/* App Info */}
        {appInfo && (
          <div className="bg-slate-800/50 backdrop-blur rounded-2xl p-6 mb-8 border border-slate-700">
            <h2 className="text-xl font-semibold mb-4 text-purple-300">应用信息</h2>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="bg-slate-700/50 rounded-lg p-4">
                <div className="text-slate-400 text-sm">应用名称</div>
                <div className="text-xl font-bold">{appInfo.name}</div>
              </div>
              <div className="bg-slate-700/50 rounded-lg p-4">
                <div className="text-slate-400 text-sm">版本</div>
                <div className="text-xl font-bold">{appInfo.version}</div>
              </div>
              <div className="bg-slate-700/50 rounded-lg p-4">
                <div className="text-slate-400 text-sm">平台</div>
                <div className="text-xl font-bold capitalize">{appInfo.platform}</div>
              </div>
            </div>
          </div>
        )}

        {/* Counter Demo */}
        <div className="bg-slate-800/50 backdrop-blur rounded-2xl p-6 mb-8 border border-slate-700">
          <h2 className="text-xl font-semibold mb-4 text-purple-300">IPC 通信示例</h2>
          <div className="text-center">
            <div className="text-6xl font-bold text-pink-400 mb-4">{counter}</div>
            <p className="text-slate-400 mb-4">
              计数器值来自主进程，展示了 IPC 通信能力
            </p>
            <div className="flex justify-center gap-4">
              <button
                onClick={() => setCounter(counter + 1)}
                className="px-6 py-2 bg-purple-600 hover:bg-purple-700 rounded-lg transition-colors"
              >
                +1
              </button>
              <button
                onClick={() => setCounter(counter - 1)}
                className="px-6 py-2 bg-pink-600 hover:bg-pink-700 rounded-lg transition-colors"
              >
                -1
              </button>
              <button
                onClick={() => setCounter(0)}
                className="px-6 py-2 bg-slate-600 hover:bg-slate-700 rounded-lg transition-colors"
              >
                重置
              </button>
            </div>
          </div>
        </div>

        {/* Dialog Demo */}
        <div className="bg-slate-800/50 backdrop-blur rounded-2xl p-6 mb-8 border border-slate-700">
          <h2 className="text-xl font-semibold mb-4 text-purple-300">原生对话框示例</h2>
          <div className="flex flex-wrap gap-4 mb-4">
            <button
              onClick={handleShowOpenDialog}
              className="px-6 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
            >
              打开文件对话框
            </button>
            <button
              onClick={handleShowSaveDialog}
              className="px-6 py-2 bg-green-600 hover:bg-green-700 rounded-lg transition-colors"
            >
              保存文件对话框
            </button>
            <button
              onClick={handleShowMessageBox}
              className="px-6 py-2 bg-yellow-600 hover:bg-yellow-700 rounded-lg transition-colors"
            >
              消息框
            </button>
          </div>
          {message && (
            <div className="bg-slate-700/50 rounded-lg p-4 text-center text-slate-300">
              {message}
            </div>
          )}
        </div>

        {/* Features */}
        <div className="bg-slate-800/50 backdrop-blur rounded-2xl p-6 border border-slate-700">
          <h2 className="text-xl font-semibold mb-4 text-purple-300">技术栈特性</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-slate-700/50 rounded-lg p-4 text-center">
              <div className="text-2xl mb-2">⚡</div>
              <div className="font-semibold">Electron</div>
              <div className="text-sm text-slate-400">跨平台桌面应用</div>
            </div>
            <div className="bg-slate-700/50 rounded-lg p-4 text-center">
              <div className="text-2xl mb-2">📘</div>
              <div className="font-semibold">TypeScript</div>
              <div className="text-sm text-slate-400">类型安全</div>
            </div>
            <div className="bg-slate-700/50 rounded-lg p-4 text-center">
              <div className="text-2xl mb-2">⚛️</div>
              <div className="font-semibold">React</div>
              <div className="text-sm text-slate-400">组件化UI</div>
            </div>
            <div className="bg-slate-700/50 rounded-lg p-4 text-center">
              <div className="text-2xl mb-2">🎨</div>
              <div className="font-semibold">Tailwind</div>
              <div className="text-sm text-slate-400">原子化CSS</div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="text-center mt-8 text-slate-500 text-sm">
          <p>按 Cmd/Ctrl + Shift + I 打开开发者工具</p>
          <p>按 Cmd/Ctrl + Q 退出应用</p>
        </footer>
      </div>
    </div>
  );
};

export default App;