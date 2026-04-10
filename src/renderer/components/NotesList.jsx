const React = require('react');
const { useNotes } = require('../store/NotesContext');

function NotesList() {
  const { getFilteredNotes, selectNote, deleteNote, loading } = useNotes();
  const notes = getFilteredNotes();

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const handleDelete = (e, noteId) => {
    e.stopPropagation();
    if (confirm('确定要删除这张便笺吗？')) {
      deleteNote(noteId);
    }
  };

  if (loading) {
    return React.createElement('main', { className: 'main-content' },
      React.createElement('div', { className: 'empty-state' },
        React.createElement('div', { className: 'empty-state-icon' }, '⏳'),
        React.createElement('div', { className: 'empty-state-text' }, '加载中...')
      )
    );
  }

  if (notes.length === 0) {
    return React.createElement('main', { className: 'main-content' },
      React.createElement('div', { className: 'notes-grid' },
        React.createElement('div', { className: 'no-notes' },
          React.createElement('div', { className: 'no-notes-icon' }, '📝'),
          React.createElement('div', { className: 'no-notes-text' }, '暂无便笺，点击左侧按钮创建第一张便笺')
        )
      )
    );
  }

  return React.createElement('main', { className: 'main-content' },
    React.createElement('div', { className: 'notes-grid' },
      notes.map((note) =>
        React.createElement('div', {
          key: note.id,
          className: 'note-card',
          onClick: () => selectNote(note.id)
        },
          React.createElement('div', {
            className: 'note-color-bar',
            style: { backgroundColor: note.color }
          }),
          React.createElement('button', {
            className: 'note-delete-btn',
            onClick: (e) => handleDelete(e, note.id)
          }, '×'),
          React.createElement('div', { className: 'note-title' },
            note.title || '无标题'
          ),
          React.createElement('div', { className: 'note-content' },
            note.content || '无内容'
          ),
          React.createElement('div', { className: 'note-date' },
            formatDate(note.updatedAt)
          )
        )
      )
    )
  );
}

module.exports = NotesList;
