import React from 'react';

const SearchBar = ({ value, onChange, placeholder = 'Search notes…' }) => {
  const containerStyle = {
    position: 'relative',
    width: '100%',
  };

  const iconStyle = {
    position: 'absolute',
    left: '10px',
    top: '50%',
    transform: 'translateY(-50%)',
    color: 'var(--text-muted)',
    fontSize: '14px',
    pointerEvents: 'none',
    userSelect: 'none',
  };

  const inputStyle = {
    width: '100%',
    padding: '7px 32px 7px 32px',
    background: 'var(--bg-elevated)',
    border: '1px solid var(--border-color)',
    borderRadius: 'var(--radius-sm)',
    fontSize: '13px',
    color: 'var(--text-primary)',
    outline: 'none',
    transition: 'border-color var(--transition)',
  };

  return (
    <div style={containerStyle}>
      <span style={iconStyle}>🔍</span>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        style={inputStyle}
        onFocus={(e) => (e.target.style.borderColor = 'var(--color-primary)')}
        onBlur={(e) => (e.target.style.borderColor = 'var(--border-color)')}
      />
      {value && (
        <button
          onClick={() => onChange('')}
          style={{
            position: 'absolute',
            right: '8px',
            top: '50%',
            transform: 'translateY(-50%)',
            background: 'none',
            border: 'none',
            color: 'var(--text-muted)',
            cursor: 'pointer',
            fontSize: '13px',
            padding: '2px',
            lineHeight: 1,
          }}
        >
          ✕
        </button>
      )}
    </div>
  );
};

export default SearchBar;