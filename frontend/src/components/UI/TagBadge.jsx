import React from 'react';

const TagBadge = ({ tag, onRemove, onClick, small = false }) => {
  const style = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '4px',
    padding: small ? '2px 7px' : '3px 9px',
    borderRadius: '100px',
    fontSize: small ? '11px' : '12px',
    fontWeight: '500',
    background: tag.color + '33',
    color: tag.color === '#E4DFB5' || tag.color === '#FBE8CE' || tag.color === '#C3CC9B'
      ? '#5a5a40'
      : tag.color,
    border: `1px solid ${tag.color}66`,
    cursor: onClick ? 'pointer' : 'default',
    userSelect: 'none',
    transition: 'opacity var(--transition)',
    whiteSpace: 'nowrap',
  };

  return (
    <span
      style={style}
      onClick={onClick}
      onMouseEnter={(e) => onClick && (e.currentTarget.style.opacity = '0.75')}
      onMouseLeave={(e) => (e.currentTarget.style.opacity = '1')}
    >
      {tag.name}
      {onRemove && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onRemove(tag.id);
          }}
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: '0 0 0 2px',
            color: 'inherit',
            fontSize: '10px',
            lineHeight: 1,
            opacity: 0.7,
          }}
        >
          ✕
        </button>
      )}
    </span>
  );
};

export default TagBadge;