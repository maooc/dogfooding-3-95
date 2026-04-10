const React = require('react');
const { NoteProvider, useNotes } = require('../store/NoteStore');
const SearchBar = require('./SearchBar').default;
const ColorFilter = require('./ColorFilter').default;
const NoteList = require('./NoteList').default;
const NoteEditor = require('./NoteEditor').default;

function AppContent() {
  const { loadNotes, state } = useNotes();

  React.useEffect(() => {
    loadNotes();
  }, [loadNotes]);

  if (state.isLoading) {
    return React.createElement('div', { className: 'loading' }, '加载中...');
  }

  if (state.error) {
    return React.createElement('div', { className: 'error' }, `错误: ${state.error}`);
  }

  return React.createElement('div', { className: 'app-container' },
    React.createElement('div', { className: 'sidebar' },
      React.createElement(SearchBar),
      React.createElement(ColorFilter),
      React.createElement(NoteList)
    ),
    React.createElement('div', { className: 'main-content' },
      React.createElement(NoteEditor)
    )
  );
}

function App() {
  return React.createElement(NoteProvider, null,
    React.createElement(AppContent)
  );
}

module.exports = { default: App };
