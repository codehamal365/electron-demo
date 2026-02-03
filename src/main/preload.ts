import { contextBridge, ipcRenderer } from 'electron';

// 暴露安全的API给渲染进程
contextBridge.exposeInMainWorld('electronAPI', {
  getAppInfo: () => ipcRenderer.invoke('get-app-info'),
  showOpenDialog: (options: Electron.OpenDialogOptions) => ipcRenderer.invoke('show-open-dialog', options),
  showSaveDialog: (options: Electron.SaveDialogOptions) => ipcRenderer.invoke('show-save-dialog', options),
  showMessageBox: (options: Electron.MessageBoxOptions) => ipcRenderer.invoke('show-message-box', options),
  // 监听主进程消息
  onUpdateCounter: (callback: (value: number) => void) => {
    const subscription = (_event: any, value: number) => callback(value);
    ipcRenderer.on('update-counter', subscription);
    return () => ipcRenderer.removeListener('update-counter', subscription);
  },
});