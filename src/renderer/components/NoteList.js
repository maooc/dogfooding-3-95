const React = require('react');

function NoteList({ notes, colors, onSelectNote, onCreateNote }) {
  const getColorById = (colorId) => {
    return colors.find(c => c.id === colorId) || colors[0];
  };

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    const now = new Date();
    const diffDays = Math.floor((now - date) / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) {
      return date.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' });
    } else if (diffDays === 1) {
      return '昨天';
    } else if (diffDays < 7) {
      return `${diffDays}天前`;
    } else {
      return date.toLocaleDateString('zh-CN', { month: 'short', day: 'numeric' });
    }
  };

  return (
    <div className="note-list">
      {notes.length === 0 ? (
        <div className="note-list-empty">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <polyline points="14 2 14 8 20 8" />
            <line x1="16" y1="13" x2="8" y2="13" />
            <line x1="16" y1="17" x2="8" y2="17" />
            <polyline points="10 9 9 9 8 9" />
          </svg>
          <p>还没有便笺</p>
          <button className="btn btn-primary" onClick={onCreateNote}>
            创建第一个便笺
          </button>
        </div>
      ) : (
        <>
          {notes.map((note) => {
            const color = getColorById(note.color);
            return (
              <div
                key={note.id}
                className="note-card"
                style={{
                  backgroundColor: color.bg,
                  borderColor: color.border
                }}
                onClick={() => onSelectNote(note)}
              >
                <div className="note-card-header">
                  <h3 className="note-card-title">
                    {note.title || '无标题'}
                  </h3>
                  <span className="note-card-date">
                    {formatDate(note.updatedAt)}
                  </span>
                </div>
                <p className="note-card-content">
                  {note.content || '无内容'}
                </p>
                <div className="note-card-footer">
                  <span 
                    className="note-card-color-dot"
                    style={{ backgroundColor: color.border }}
                  />
                </div>
              </div>
            );
          })}
        </>
      )}
    </div>
  );
}

module.exports = { NoteList };
