const React = require('react');

function ColorFilter({ colors, selectedColor, onSelectColor }) {
  return (
    <div className="color-filter">
      <button
        className={`color-filter-btn ${selectedColor === null ? 'active' : ''}`}
        onClick={() => onSelectColor(null)}
        title="全部"
      >
        全部
      </button>
      {colors.map((color) => (
        <button
          key={color.id}
          className={`color-filter-dot ${selectedColor === color.id ? 'active' : ''}`}
          style={{ backgroundColor: color.bg, borderColor: color.border }}
          onClick={() => onSelectColor(color.id)}
          title={color.name}
        />
      ))}
    </div>
  );
}

module.exports = { ColorFilter };
