const React = require('react');
const Sidebar = require('./Sidebar');
const NotesList = require('./NotesList');
const NoteEditor = require('./NoteEditor');
const { useNotes } = require('../store/NotesContext');

function App() {
  const { selectedNoteId } = useNotes();

  return React.createElement('div', { className: 'app' },
    React.createElement(Sidebar),
    selectedNoteId
      ? React.createElement(NoteEditor)
      : React.createElement(NotesList)
  );
}

module.exports = App;
