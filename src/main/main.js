const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const fs = require('fs');

const NOTES_FILE = path.join(app.getPath('userData'), 'sticky-notes-data.json');

let mainWindow;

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
    },
    titleBarStyle: 'hiddenInset'
  });

  const isDev = process.env.NODE_ENV === 'development';
  
  if (isDev) {
    mainWindow.loadFile(path.join(__dirname, '../../public/index.html'));
    mainWindow.webContents.openDevTools();
  } else {
    mainWindow.loadFile(path.join(__dirname, '../../public/index.html'));
  }

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});

function readNotesData() {
  try {
    if (fs.existsSync(NOTES_FILE)) {
      const data = fs.readFileSync(NOTES_FILE, 'utf8');
      return JSON.parse(data);
    }
  } catch (error) {
    console.error('Error reading notes file:', error);
  }
  return { notes: [] };
}

function writeNotesData(data) {
  try {
    fs.writeFileSync(NOTES_FILE, JSON.stringify(data, null, 2), 'utf8');
    return true;
  } catch (error) {
    console.error('Error writing notes file:', error);
    return false;
  }
}

ipcMain.handle('notes:getAll', async () => {
  try {
    const data = readNotesData();
    return { success: true, data: data.notes || [] };
  } catch (error) {
    return { success: false, error: error.message };
  }
});

ipcMain.handle('notes:save', async (event, note) => {
  try {
    const data = readNotesData();
    const notes = data.notes || [];
    
    const existingIndex = notes.findIndex(n => n.id === note.id);
    
    if (existingIndex >= 0) {
      notes[existingIndex] = { ...note, updatedAt: new Date().toISOString() };
    } else {
      notes.push({
        ...note,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      });
    }
    
    data.notes = notes;
    const success = writeNotesData(data);
    
    return { success, data: notes };
  } catch (error) {
    return { success: false, error: error.message };
  }
});

ipcMain.handle('notes:delete', async (event, noteId) => {
  try {
    const data = readNotesData();
    const notes = (data.notes || []).filter(n => n.id !== noteId);
    
    data.notes = notes;
    const success = writeNotesData(data);
    
    return { success, data: notes };
  } catch (error) {
    return { success: false, error: error.message };
  }
});

ipcMain.handle('notes:export', async (event, filePath) => {
  try {
    const data = readNotesData();
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
});
