const React = require('react');
const { useState, useEffect, useCallback } = React;

function NoteEditor({ note, colors, onSave, onCancel, onDelete }) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [color, setColor] = useState('yellow');
  const [isDirty, setIsDirty] = useState(false);

  useEffect(() => {
    if (note) {
      setTitle(note.title || '');
      setContent(note.content || '');
      setColor(note.color || 'yellow');
      setIsDirty(false);
    } else {
      setTitle('');
      setContent('');
      setColor('yellow');
      setIsDirty(false);
    }
  }, [note]);

  const handleTitleChange = useCallback((e) => {
    setTitle(e.target.value);
    setIsDirty(true);
  }, []);

  const handleContentChange = useCallback((e) => {
    setContent(e.target.value);
    setIsDirty(true);
  }, []);

  const handleColorChange = useCallback((colorId) => {
    setColor(colorId);
    setIsDirty(true);
  }, []);

  const handleSave = useCallback(() => {
    const noteData = {
      ...(note || {}),
      title: title.trim(),
      content: content.trim(),
      color
    };
    onSave(noteData);
    setIsDirty(false);
  }, [note, title, content, color, onSave]);

  const handleDelete = useCallback(() => {
    if (note && note.id) {
      onDelete(note.id);
    }
  }, [note, onDelete]);

  const selectedColor = colors.find(c => c.id === color) || colors[0];

  return (
    <div className="note-editor-overlay">
      <div 
        className="note-editor"
        style={{ 
          backgroundColor: selectedColor.bg,
          borderColor: selectedColor.border 
        }}
      >
        <div className="note-editor-header">
          <input
            type="text"
            className="note-editor-title"
            placeholder="便笺标题..."
            value={title}
            onChange={handleTitleChange}
          />
          <button className="note-editor-close" onClick={onCancel}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <div className="note-editor-colors">
          {colors.map((c) => (
            <button
              key={c.id}
              className={`color-option ${color === c.id ? 'active' : ''}`}
              style={{ backgroundColor: c.bg, borderColor: c.border }}
              onClick={() => handleColorChange(c.id)}
              title={c.name}
            />
          ))}
        </div>

        <textarea
          className="note-editor-content"
          placeholder="输入便笺内容..."
          value={content}
          onChange={handleContentChange}
          rows={12}
        />

        <div className="note-editor-footer">
          {note && note.id && (
            <button className="btn btn-danger" onClick={handleDelete}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="3 6 5 6 21 6" />
                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
              </svg>
              删除
            </button>
          )}
          <div className="note-editor-actions">
            <button className="btn btn-secondary" onClick={onCancel}>
              取消
            </button>
            <button 
              className="btn btn-primary" 
              onClick={handleSave}
              disabled={!title.trim() && !content.trim()}
            >
              保存
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

module.exports = { NoteEditor };
