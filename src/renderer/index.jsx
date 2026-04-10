const React = require('react');
const { createRoot } = require('react-dom/client');
const App = require('./components/App');
const { NotesProvider } = require('./store/NotesContext');
require('./styles.css');

const root = createRoot(document.getElementById('root'));
root.render(
  React.createElement(NotesProvider, null,
    React.createElement(App)
  )
);
