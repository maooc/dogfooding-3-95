const React = require('react');
const { useState, useMemo, useCallback } = React;
require('../styles/App.css');
const { createNotesStore } = require('../store/notesStore');
const { useDebounce } = require('../hooks/useDebounce');
const { SearchBar } = require('./SearchBar');
const { ColorFilter } = require('./ColorFilter');
const { NoteList } = require('./NoteList');
const { NoteEditor } = require('./NoteEditor');

function App() {
  const { notes, loading, error, loadNotes, saveNote, deleteNote, createNote, colors } = createNotesStore();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedColor, setSelectedColor] = useState(null);
  const [editingNote, setEditingNote] = useState(null);
  const [isEditorOpen, setIsEditorOpen] = useState(false);

  const debouncedSearchQuery = useDebounce(searchQuery, 300);

  const filteredNotes = useMemo(() => {
    let result = [...notes];

    if (selectedColor) {
      result = result.filter(note => note.color === selectedColor);
    }

    if (debouncedSearchQuery.trim()) {
      const query = debouncedSearchQuery.toLowerCase().trim();
      result = result.filter(note => 
        (note.title && note.title.toLowerCase().includes(query)) ||
        (note.content && note.content.toLowerCase().includes(query))
      );
    }

    result.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));

    return result;
  }, [notes, selectedColor, debouncedSearchQuery]);

  const handleCreateNote = useCallback(() => {
    const newNote = createNote();
    setEditingNote(newNote);
    setIsEditorOpen(true);
  }, [createNote]);

  const handleSelectNote = useCallback((note) => {
    setEditingNote(note);
    setIsEditorOpen(true);
  }, []);

  const handleSaveNote = useCallback(async (noteData) => {
    const result = await saveNote(noteData);
    if (result.success) {
      setIsEditorOpen(false);
      setEditingNote(null);
    }
  }, [saveNote]);

  const handleDeleteNote = useCallback(async (noteId) => {
    const result = await deleteNote(noteId);
    if (result.success) {
      setIsEditorOpen(false);
      setEditingNote(null);
    }
  }, [deleteNote]);

  const handleCloseEditor = useCallback(() => {
    setIsEditorOpen(false);
    setEditingNote(null);
  }, []);

  return (
    <div className="app">
      <header className="app-header">
        <div className="app-header-left">
          <h1 className="app-title">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
              <line x1="16" y1="13" x2="8" y2="13" />
              <line x1="16" y1="17" x2="8" y2="17" />
              <polyline points="10 9 9 9 8 9" />
            </svg>
            便笺
          </h1>
          <span className="app-note-count">
            {filteredNotes.length} 个便笺
          </span>
        </div>
        <button className="btn btn-primary btn-create" onClick={handleCreateNote}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          新建便笺
        </button>
      </header>

      <div className="app-toolbar">
        <SearchBar 
          value={searchQuery}
          onChange={setSearchQuery}
        />
        <ColorFilter
          colors={colors}
          selectedColor={selectedColor}
          onSelectColor={setSelectedColor}
        />
      </div>

      <main className="app-main">
        {loading ? (
          <div className="app-loading">
            <div className="loading-spinner" />
            <p>加载中...</p>
          </div>
        ) : error ? (
          <div className="app-error">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
            <p>{error}</p>
            <button className="btn btn-secondary" onClick={loadNotes}>
              重试
            </button>
          </div>
        ) : (
          <NoteList
            notes={filteredNotes}
            colors={colors}
            onSelectNote={handleSelectNote}
            onCreateNote={handleCreateNote}
          />
        )}
      </main>

      {isEditorOpen && (
        <NoteEditor
          note={editingNote}
          colors={colors}
          onSave={handleSaveNote}
          onCancel={handleCloseEditor}
          onDelete={handleDeleteNote}
        />
      )}
    </div>
  );
}

module.exports = { App };
