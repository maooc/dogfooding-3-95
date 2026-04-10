const React = require('react');
const { useNotes, COLORS } = require('../store/NoteStore');

function NoteEditor() {
  const { getSelectedNote, updateNote, deleteNote, state } = useNotes();
  const selectedNote = getSelectedNote();

  const handleTitleChange = (e) => {
    if (selectedNote) {
      updateNote(selectedNote.id, { title: e.target.value });
    }
  };

  const handleContentChange = (e) => {
    if (selectedNote) {
      updateNote(selectedNote.id, { content: e.target.value });
    }
  };

  const handleColorChange = (colorId) => {
    if (selectedNote) {
      updateNote(selectedNote.id, { color: colorId });
    }
  };

  const handleDelete = () => {
    if (selectedNote && confirm('确定要删除这个便笺吗？')) {
      deleteNote(selectedNote.id);
    }
  };

  if (!selectedNote) {
    return React.createElement('div', { className: 'note-editor empty' },
      React.createElement('div', { className: 'empty-state' }, 
        state.notes.length === 0 ? '点击"新建"创建第一个便笺' : '选择一个便笺开始编辑'
      )
    );
  }

  return React.createElement('div', { className: 'note-editor' },
    React.createElement('div', { className: 'editor-header' },
      React.createElement('input', {
        type: 'text',
        className: 'note-title-input',
        value: selectedNote.title,
        onChange: handleTitleChange,
        placeholder: '便笺标题'
      }),
      React.createElement('div', { className: 'editor-actions' },
        React.createElement('div', { className: 'color-selector' },
          COLORS.map(color =>
            React.createElement('button', {
              key: color.id,
              className: `color-option ${selectedNote.color === color.id ? 'selected' : ''}`,
              style: { backgroundColor: color.value },
              onClick: () => handleColorChange(color.id),
              title: color.name
            })
          )
        ),
        React.createElement('button', {
          className: 'delete-btn',
          onClick: handleDelete
        }, '删除')
      )
    ),
    React.createElement('textarea', {
      className: 'note-content-input',
      value: selectedNote.content,
      onChange: handleContentChange,
      placeholder: '在这里输入便笺内容...'
    }),
    React.createElement('div', { className: 'editor-footer' },
      React.createElement('span', null, `创建于: ${formatDate(selectedNote.createdAt)}`),
      React.createElement('span', null, `更新于: ${formatDate(selectedNote.updatedAt)}`)
    )
  );
}

function formatDate(timestamp) {
  const date = new Date(timestamp);
  return date.toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}

module.exports = { default: NoteEditor };
