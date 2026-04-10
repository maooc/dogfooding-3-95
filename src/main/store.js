const fs = require('fs');
const path = require('path');
const { app } = require('electron');

class NotesStore {
  constructor() {
    const userDataPath = app.getPath('userData');
    this.filePath = path.join(userDataPath, 'notes.json');
    this.notes = this.loadNotes();
  }

  loadNotes() {
    try {
      if (fs.existsSync(this.filePath)) {
        const data = fs.readFileSync(this.filePath, 'utf8');
        return JSON.parse(data);
      }
    } catch (error) {
      console.error('Error loading notes:', error);
    }
    return [];
  }

  saveNotes() {
    try {
      fs.writeFileSync(this.filePath, JSON.stringify(this.notes, null, 2));
    } catch (error) {
      console.error('Error saving notes:', error);
      throw error;
    }
  }

  getAllNotes() {
    return this.notes.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
  }

  createNote(noteData) {
    const now = new Date().toISOString();
    const note = {
      id: Date.now().toString(),
      title: noteData.title || '',
      content: noteData.content || '',
      color: noteData.color || '#ffffff',
      createdAt: now,
      updatedAt: now
    };
    this.notes.unshift(note);
    this.saveNotes();
    return note;
  }

  updateNote(id, noteData) {
    const index = this.notes.findIndex(note => note.id === id);
    if (index !== -1) {
      this.notes[index] = {
        ...this.notes[index],
        ...noteData,
        updatedAt: new Date().toISOString()
      };
      this.saveNotes();
      return this.notes[index];
    }
    throw new Error('Note not found');
  }

  deleteNote(id) {
    const index = this.notes.findIndex(note => note.id === id);
    if (index !== -1) {
      this.notes.splice(index, 1);
      this.saveNotes();
      return true;
    }
    throw new Error('Note not found');
  }
}

module.exports = NotesStore;
