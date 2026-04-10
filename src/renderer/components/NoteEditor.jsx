const React = require('react');
const { useCallback } = require('react');
const { useNotes } = require('../store/NotesContext');
const { NOTE_COLORS } = require('../constants/colors');

function NoteEditor() {
  const { notes, selectedNoteId, updateNote, selectNote } = useNotes();
  const note = notes.find(n => n.id === selectedNoteId);

  const updateField = useCallback((field, value) => {
    if (note) {
      updateNote(note.id, { [field]: value });
    }
  }, [note, updateNote]);

  const handleTitleChange = (e) => {
    updateField('title', e.target.value);
  };

  const handleContentChange = (e) => {
    updateField('content', e.target.value);
  };

  const handleColorChange = (color) => {
    updateField('color', color);
  };

  const handleBack = () => {
    selectNote(null);
  };

  if (!note) {
    return React.createElement('main', { className: 'main-content' },
      React.createElement('div', { className: 'empty-state' },
        React.createElement('div', { className: 'empty-state-text' }, '便笺不存在')
      )
    );
  }

  return React.createElement('main', { className: 'main-content' },
    React.createElement('div', {
      className: 'editor-panel',
      style: { backgroundColor: note.color }
    },
      React.createElement('div', { className: 'editor-header' },
        React.createElement('button', {
          onClick: handleBack,
          style: {
            background: 'none',
            border: 'none',
            fontSize: '20px',
            cursor: 'pointer',
            marginRight: '16px',
            color: '#666'
          }
        }, '←'),
        React.createElement('input', {
          type: 'text',
          className: 'editor-title-input',
          placeholder: '输入标题...',
          value: note.title,
          onChange: handleTitleChange
        }),
        React.createElement('div', { className: 'color-picker' },
          NOTE_COLORS.map((color) =>
            React.createElement('button', {
              key: color.id,
              className: `color-option ${note.color === color.value ? 'selected' : ''}`,
              style: { backgroundColor: color.value },
              onClick: () => handleColorChange(color.value),
              title: color.name
            })
          )
        )
      ),
      React.createElement('textarea', {
        className: 'editor-content',
        placeholder: '开始写点什么...',
        value: note.content,
        onChange: handleContentChange
      })
    )
  );
}

module.exports = NoteEditor;
