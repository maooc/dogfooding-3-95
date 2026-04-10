const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  getAllNotes: () => ipcRenderer.invoke('notes:getAll'),
  saveNotes: (notes) => ipcRenderer.invoke('notes:save', notes),
  getDataPath: () => ipcRenderer.invoke('notes:getDataPath')
});
