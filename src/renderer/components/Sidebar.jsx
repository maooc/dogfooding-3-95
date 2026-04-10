const React = require('react');
const { useMemo } = require('react');
const { useNotes } = require('../store/NotesContext');
const { NOTE_COLORS } = require('../constants/colors');
const { debounce } = require('../utils/debounce');

function Sidebar() {
  const { createNote, setSearchQuery, colorFilter, setColorFilter } = useNotes();

  const debouncedSearch = useMemo(
    () => debounce((query) => setSearchQuery(query), 300),
    [setSearchQuery]
  );

  const handleSearch = (e) => {
    debouncedSearch(e.target.value);
  };

  const handleCreateNote = () => {
    createNote({
      title: '',
      content: '',
      color: colorFilter || '#ffffff'
    });
  };

  const handleColorFilter = (colorValue) => {
    setColorFilter(colorFilter === colorValue ? null : colorValue);
  };

  const colorFilters = [
    { value: null, label: '全部' },
    ...NOTE_COLORS
  ];

  return React.createElement('aside', { className: 'sidebar' },
    React.createElement('h1', { className: 'sidebar-title' }, '便笺'),
    React.createElement('button', {
      className: 'new-note-btn',
      onClick: handleCreateNote
    }, '新建便笺'),
    React.createElement('input', {
      type: 'text',
      className: 'search-input',
      placeholder: '搜索便笺...',
      onChange: handleSearch
    }),
    React.createElement('div', { className: 'filter-section' },
      React.createElement('div', { className: 'filter-title' }, '按颜色筛选'),
      React.createElement('div', { className: 'color-filters' },
        colorFilters.map((color) =>
          React.createElement('button', {
            key: color.value || 'all',
            className: `color-filter-btn ${color.value === null ? 'all' : ''} ${colorFilter === color.value ? 'active' : ''}`,
            style: color.value ? { backgroundColor: color.value } : {},
            onClick: () => handleColorFilter(color.value),
            title: color.name || color.label
          }, color.value === null ? '✓' : null)
        )
      )
    )
  );
}

module.exports = Sidebar;
