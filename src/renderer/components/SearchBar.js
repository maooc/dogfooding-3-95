const React = require('react');
const { useNotes } = require('../store/NoteStore');
const { debounce } = require('../utils/helpers');

function SearchBar() {
  const { setSearchKeyword } = useNotes();
  const [localValue, setLocalValue] = React.useState('');

  const debouncedSetSearch = React.useMemo(
    () => debounce((value) => {
      setSearchKeyword(value);
    }, 300),
    [setSearchKeyword]
  );

  const handleChange = (e) => {
    const value = e.target.value;
    setLocalValue(value);
    debouncedSetSearch(value);
  };

  return React.createElement('div', { className: 'search-bar' },
    React.createElement('input', {
      type: 'text',
      placeholder: '搜索便笺标题或内容...',
      value: localValue,
      onChange: handleChange,
      className: 'search-input'
    })
  );
}

module.exports = { default: SearchBar };
