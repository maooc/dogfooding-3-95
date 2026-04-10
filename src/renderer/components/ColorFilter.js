const React = require('react');
const { useNotes } = require('../store/NoteStore');

function ColorFilter() {
  const { COLORS, state, setFilterColor } = useNotes();

  const handleColorClick = (colorId) => {
    setFilterColor(state.filterColor === colorId ? null : colorId);
  };

  return React.createElement('div', { className: 'color-filter' },
    React.createElement('div', { className: 'filter-label' }, '按颜色筛选:'),
    React.createElement('div', { className: 'color-buttons' },
      COLORS.map(color =>
        React.createElement('button', {
          key: color.id,
          className: `color-btn ${state.filterColor === color.id ? 'active' : ''}`,
          style: { backgroundColor: color.value },
          onClick: () => handleColorClick(color.id),
          title: color.name
        })
      )
    )
  );
}

module.exports = { default: ColorFilter };
