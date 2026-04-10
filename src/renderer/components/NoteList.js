const React = require('react');
const { useNotes } = require('../store/NoteStore');

function NoteList() {
  const { getFilteredNotes, selectNote, createNote, state } = useNotes();
  const notes = getFilteredNotes();

  const formatDate = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleDateString('zh-CN', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const truncateText = (text, maxLength = 50) => {
    if (!text) return '';
    return text.length > maxLength ? text.substring(0, maxLength) + '...' : text;
  };

  return React.createElement('div', { className: 'note-list-container' },
    React.createElement('div', { className: 'note-list-header' },
      React.createElement('span', null, `便笺列表 (${notes.length})`),
      React.createElement('button', {
        className: 'add-note-btn',
        onClick: createNote
      }, '+ 新建')
    ),
    React.createElement('div', { className: 'note-list' },
      notes.length === 0
        ? React.createElement('div', { className: 'empty-state' }, '暂无便笺')
        : notes.map(note =>
            React.createElement('div', {
              key: note.id,
              className: `note-item ${state.selectedNoteId === note.id ? 'selected' : ''}`,
              onClick: () => selectNote(note.id)
            },
            React.createElement('div', {
              className: 'note-color-indicator',
              style: { backgroundColor: getColorValue(note.color) }
            }),
            React.createElement('div', { className: 'note-item-content' },
              React.createElement('div', { className: 'note-item-title' }, note.title),
              React.createElement('div', { className: 'note-item-preview' }, truncateText(note.content)),
              React.createElement('div', { className: 'note-item-date' }, formatDate(note.updatedAt))
            )
          )
        )
    )
  );
}

function getColorValue(colorId) {
  const colorMap = {
    'default': '#ffffff',
    'red': '#ffebee',
    'yellow': '#fffde7',
    'green': '#e8f5e9',
    'blue': '#e3f2fd',
    'purple': '#f3e5f5',
    'orange': '#fff3e0'
  };
  return colorMap[colorId] || '#ffffff';
}

module.exports = { default: NoteList };
