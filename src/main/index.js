const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const NotesStore = require('./store');

let mainWindow;
let notesStore;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    minWidth: 800,
    minHeight: 600,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false
    }
  });

  mainWindow.loadFile(path.join(__dirname, 'index.html'));

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

app.whenReady().then(() => {
  notesStore = new NotesStore();
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

ipcMain.handle('notes:getAll', () => {
  try {
    return { success: true, data: notesStore.getAllNotes() };
  } catch (error) {
    return { success: false, error: error.message };
  }
});

ipcMain.handle('notes:create', (event, noteData) => {
  try {
    const note = notesStore.createNote(noteData);
    return { success: true, data: note };
  } catch (error) {
    return { success: false, error: error.message };
  }
});

ipcMain.handle('notes:update', (event, id, noteData) => {
  try {
    const note = notesStore.updateNote(id, noteData);
    return { success: true, data: note };
  } catch (error) {
    return { success: false, error: error.message };
  }
});

ipcMain.handle('notes:delete', (event, id) => {
  try {
    notesStore.deleteNote(id);
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
});
