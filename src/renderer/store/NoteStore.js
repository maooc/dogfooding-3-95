const React = require('react');

const NoteContext = React.createContext(null);

const COLORS = [
  { id: 'default', name: '默认', value: '#ffffff' },
  { id: 'red', name: '红色', value: '#ffebee' },
  { id: 'yellow', name: '黄色', value: '#fffde7' },
  { id: 'green', name: '绿色', value: '#e8f5e9' },
  { id: 'blue', name: '蓝色', value: '#e3f2fd' },
  { id: 'purple', name: '紫色', value: '#f3e5f5' },
  { id: 'orange', name: '橙色', value: '#fff3e0' }
];

const initialState = {
  notes: [],
  selectedNoteId: null,
  searchKeyword: '',
  filterColor: null,
  isLoading: true,
  error: null
};

function noteReducer(state, action) {
  switch (action.type) {
    case 'SET_NOTES':
      return { ...state, notes: action.payload, isLoading: false };
    case 'ADD_NOTE': {
      const newNotes = [...state.notes, action.payload];
      return { ...state, notes: newNotes, selectedNoteId: action.payload.id };
    }
    case 'UPDATE_NOTE': {
      const updatedNotes = state.notes.map(note =>
        note.id === action.payload.id ? { ...note, ...action.payload, updatedAt: Date.now() } : note
      );
      return { ...state, notes: updatedNotes };
    }
    case 'DELETE_NOTE': {
      const filteredNotes = state.notes.filter(note => note.id !== action.payload);
      const newSelectedId = state.selectedNoteId === action.payload 
        ? (filteredNotes.length > 0 ? filteredNotes[0].id : null)
        : state.selectedNoteId;
      return { ...state, notes: filteredNotes, selectedNoteId: newSelectedId };
    }
    case 'SELECT_NOTE':
      return { ...state, selectedNoteId: action.payload };
    case 'SET_SEARCH_KEYWORD':
      return { ...state, searchKeyword: action.payload };
    case 'SET_FILTER_COLOR':
      return { ...state, filterColor: action.payload };
    case 'SET_ERROR':
      return { ...state, error: action.payload, isLoading: false };
    default:
      return state;
  }
}

function NoteProvider({ children }) {
  const [state, dispatch] = React.useReducer(noteReducer, initialState);

  const loadNotes = React.useCallback(async () => {
    try {
      const notes = await window.electronAPI.getAllNotes();
      dispatch({ type: 'SET_NOTES', payload: notes });
      if (notes.length > 0) {
        dispatch({ type: 'SELECT_NOTE', payload: notes[0].id });
      }
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: error.message });
    }
  }, []);

  const saveNotes = React.useCallback(async (notes) => {
    try {
      await window.electronAPI.saveNotes(notes);
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: error.message });
    }
  }, []);

  const createNote = React.useCallback(() => {
    const newNote = {
      id: Date.now().toString(),
      title: '新便笺',
      content: '',
      color: 'default',
      createdAt: Date.now(),
      updatedAt: Date.now()
    };
    dispatch({ type: 'ADD_NOTE', payload: newNote });
    const updatedNotes = [...state.notes, newNote];
    saveNotes(updatedNotes);
  }, [state.notes, saveNotes]);

  const updateNote = React.useCallback((id, updates) => {
    dispatch({ type: 'UPDATE_NOTE', payload: { id, ...updates } });
    const updatedNotes = state.notes.map(note =>
      note.id === id ? { ...note, ...updates, updatedAt: Date.now() } : note
    );
    saveNotes(updatedNotes);
  }, [state.notes, saveNotes]);

  const deleteNote = React.useCallback((id) => {
    dispatch({ type: 'DELETE_NOTE', payload: id });
    const filteredNotes = state.notes.filter(note => note.id !== id);
    saveNotes(filteredNotes);
  }, [state.notes, saveNotes]);

  const selectNote = React.useCallback((id) => {
    dispatch({ type: 'SELECT_NOTE', payload: id });
  }, []);

  const setSearchKeyword = React.useCallback((keyword) => {
    dispatch({ type: 'SET_SEARCH_KEYWORD', payload: keyword });
  }, []);

  const setFilterColor = React.useCallback((color) => {
    dispatch({ type: 'SET_FILTER_COLOR', payload: color });
  }, []);

  const getFilteredNotes = React.useCallback(() => {
    let filtered = state.notes;
    
    if (state.filterColor) {
      filtered = filtered.filter(note => note.color === state.filterColor);
    }
    
    if (state.searchKeyword) {
      const keyword = state.searchKeyword.toLowerCase();
      filtered = filtered.filter(note =>
        note.title.toLowerCase().includes(keyword) ||
        note.content.toLowerCase().includes(keyword)
      );
    }
    
    return filtered.sort((a, b) => b.updatedAt - a.updatedAt);
  }, [state.notes, state.filterColor, state.searchKeyword]);

  const getSelectedNote = React.useCallback(() => {
    return state.notes.find(note => note.id === state.selectedNoteId) || null;
  }, [state.notes, state.selectedNoteId]);

  const value = {
    state,
    dispatch,
    loadNotes,
    createNote,
    updateNote,
    deleteNote,
    selectNote,
    setSearchKeyword,
    setFilterColor,
    getFilteredNotes,
    getSelectedNote,
    COLORS
  };

  return React.createElement(NoteContext.Provider, { value }, children);
}

function useNotes() {
  const context = React.useContext(NoteContext);
  if (!context) {
    throw new Error('useNotes must be used within a NoteProvider');
  }
  return context;
}

module.exports = { NoteContext, NoteProvider, useNotes, COLORS };
