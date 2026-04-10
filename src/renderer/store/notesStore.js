const { useState, useEffect, useCallback } = require('react');

const COLORS = [
  { id: 'yellow', name: '黄色', bg: '#fef3c7', border: '#f59e0b' },
  { id: 'blue', name: '蓝色', bg: '#dbeafe', border: '#3b82f6' },
  { id: 'green', name: '绿色', bg: '#d1fae5', border: '#10b981' },
  { id: 'pink', name: '粉色', bg: '#fce7f3', border: '#ec4899' },
  { id: 'purple', name: '紫色', bg: '#ede9fe', border: '#8b5cf6' },
  { id: 'orange', name: '橙色', bg: '#ffedd5', border: '#f97316' }
];

function createNotesStore() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const loadNotes = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await window.electronAPI.getAllNotes();
      if (result.success) {
        setNotes(result.data || []);
      } else {
        setError(result.error || '加载便笺失败');
      }
    } catch (err) {
      setError(err.message || '加载便笺失败');
      console.error('Error loading notes:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  const saveNote = useCallback(async (note) => {
    setError(null);
    try {
      const result = await window.electronAPI.saveNote(note);
      if (result.success) {
        setNotes(result.data);
        return { success: true };
      } else {
        setError(result.error || '保存便笺失败');
        return { success: false, error: result.error };
      }
    } catch (err) {
      setError(err.message || '保存便笺失败');
      console.error('Error saving note:', err);
      return { success: false, error: err.message };
    }
  }, []);

  const deleteNote = useCallback(async (noteId) => {
    setError(null);
    try {
      const result = await window.electronAPI.deleteNote(noteId);
      if (result.success) {
        setNotes(result.data);
        return { success: true };
      } else {
        setError(result.error || '删除便笺失败');
        return { success: false, error: result.error };
      }
    } catch (err) {
      setError(err.message || '删除便笺失败');
      console.error('Error deleting note:', err);
      return { success: false, error: err.message };
    }
  }, []);

  const createNote = useCallback((colorId = 'yellow') => {
    return {
      id: Date.now().toString(),
      title: '',
      content: '',
      color: colorId,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
  }, []);

  useEffect(() => {
    loadNotes();
  }, [loadNotes]);

  return {
    notes,
    loading,
    error,
    loadNotes,
    saveNote,
    deleteNote,
    createNote,
    colors: COLORS
  };
}

module.exports = { createNotesStore, COLORS };
