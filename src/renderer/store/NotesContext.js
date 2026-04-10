const React = require('react');
const { createContext, useContext, useReducer, useEffect, useCallback } = React;

const NotesContext = createContext();

const actionTypes = {
  SET_NOTES: 'SET_NOTES',
  ADD_NOTE: 'ADD_NOTE',
  UPDATE_NOTE: 'UPDATE_NOTE',
  DELETE_NOTE: 'DELETE_NOTE',
  SELECT_NOTE: 'SELECT_NOTE',
  SET_SEARCH: 'SET_SEARCH',
  SET_COLOR_FILTER: 'SET_COLOR_FILTER',
  SET_LOADING: 'SET_LOADING',
  SET_ERROR: 'SET_ERROR'
};

function notesReducer(state, action) {
  switch (action.type) {
    case actionTypes.SET_NOTES:
      return { ...state, notes: action.payload, loading: false };
    case actionTypes.ADD_NOTE:
      return {
        ...state,
        notes: [action.payload, ...state.notes],
        selectedNoteId: action.payload.id
      };
    case actionTypes.UPDATE_NOTE:
      return {
        ...state,
        notes: state.notes.map(note =>
          note.id === action.payload.id ? action.payload : note
        )
      };
    case actionTypes.DELETE_NOTE:
      return {
        ...state,
        notes: state.notes.filter(note => note.id !== action.payload),
        selectedNoteId: state.selectedNoteId === action.payload ? null : state.selectedNoteId
      };
    case actionTypes.SELECT_NOTE:
      return { ...state, selectedNoteId: action.payload };
    case actionTypes.SET_SEARCH:
      return { ...state, searchQuery: action.payload };
    case actionTypes.SET_COLOR_FILTER:
      return { ...state, colorFilter: action.payload };
    case actionTypes.SET_LOADING:
      return { ...state, loading: action.payload };
    case actionTypes.SET_ERROR:
      return { ...state, error: action.payload, loading: false };
    default:
      return state;
  }
}

const initialState = {
  notes: [],
  selectedNoteId: null,
  searchQuery: '',
  colorFilter: null,
  loading: true,
  error: null
};

function NotesProvider({ children }) {
  const [state, dispatch] = useReducer(notesReducer, initialState);

  useEffect(() => {
    async function loadNotes() {
      try {
        const result = await window.electronAPI.getAllNotes();
        if (result.success) {
          dispatch({ type: actionTypes.SET_NOTES, payload: result.data });
        } else {
          dispatch({ type: actionTypes.SET_ERROR, payload: result.error });
        }
      } catch (error) {
        dispatch({ type: actionTypes.SET_ERROR, payload: error.message });
      }
    }
    loadNotes();
  }, []);

  const createNote = useCallback(async (noteData) => {
    try {
      const result = await window.electronAPI.createNote(noteData);
      if (result.success) {
        dispatch({ type: actionTypes.ADD_NOTE, payload: result.data });
        return result.data;
      }
      throw new Error(result.error);
    } catch (error) {
      dispatch({ type: actionTypes.SET_ERROR, payload: error.message });
      return null;
    }
  }, []);

  const updateNote = useCallback(async (id, noteData) => {
    try {
      const result = await window.electronAPI.updateNote(id, noteData);
      if (result.success) {
        dispatch({ type: actionTypes.UPDATE_NOTE, payload: result.data });
        return result.data;
      }
      throw new Error(result.error);
    } catch (error) {
      dispatch({ type: actionTypes.SET_ERROR, payload: error.message });
      return null;
    }
  }, []);

  const deleteNote = useCallback(async (id) => {
    try {
      const result = await window.electronAPI.deleteNote(id);
      if (result.success) {
        dispatch({ type: actionTypes.DELETE_NOTE, payload: id });
        return true;
      }
      throw new Error(result.error);
    } catch (error) {
      dispatch({ type: actionTypes.SET_ERROR, payload: error.message });
      return false;
    }
  }, []);

  const selectNote = useCallback((id) => {
    dispatch({ type: actionTypes.SELECT_NOTE, payload: id });
  }, []);

  const setSearchQuery = useCallback((query) => {
    dispatch({ type: actionTypes.SET_SEARCH, payload: query });
  }, []);

  const setColorFilter = useCallback((color) => {
    dispatch({ type: actionTypes.SET_COLOR_FILTER, payload: color });
  }, []);

  const getFilteredNotes = useCallback(() => {
    let filtered = [...state.notes];

    if (state.colorFilter) {
      filtered = filtered.filter(note => note.color === state.colorFilter);
    }

    if (state.searchQuery) {
      const query = state.searchQuery.toLowerCase();
      filtered = filtered.filter(note =>
        note.title.toLowerCase().includes(query) ||
        note.content.toLowerCase().includes(query)
      );
    }

    return filtered;
  }, [state.notes, state.colorFilter, state.searchQuery]);

  const value = {
    ...state,
    createNote,
    updateNote,
    deleteNote,
    selectNote,
    setSearchQuery,
    setColorFilter,
    getFilteredNotes
  };

  return React.createElement(NotesContext.Provider, { value }, children);
}

function useNotes() {
  const context = useContext(NotesContext);
  if (!context) {
    throw new Error('useNotes must be used within a NotesProvider');
  }
  return context;
}

module.exports = { NotesProvider, useNotes };
