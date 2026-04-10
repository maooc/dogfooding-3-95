const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  getAllNotes: () => ipcRenderer.invoke('notes:getAll'),
  createNote: (noteData) => ipcRenderer.invoke('notes:create', noteData),
  updateNote: (id, noteData) => ipcRenderer.invoke('notes:update', id, noteData),
  deleteNote: (id) => ipcRenderer.invoke('notes:delete', id)
});
