import React, { useState } from 'react';
import { formatDate, getPreviewText, truncate } from '../../utils/helpers';
import TagBadge from '../UI/TagBadge';

const NoteCard = ({ note, isActive, onSelect, onDelete, onTogglePin }) => {
  const [showActions, setShowActions] = useState(false);

  const cardStyle = {
    padding: '12px 14px',
    borderRadius: 'var(--radius-md)',
    cursor: 'pointer',
    margin: '2px 8px',
    background: isActive ? 'var(--color-secondary)' : 'transparent',
    border: isActive
      ? '1px solid var(--color-primary-light)'
      : '1px solid transparent',
    transition: 'all var(--transition)',
    position: 'relative',
  };

  const titleStyle = {
    fontSize: '14px',
    fontWeight: '600',
    color: 'var(--text-primary)',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
    marginBottom: '4px',
    paddingRight: '20px',
  };

  const previewStyle = {
    fontSize: '12px',
    color: 'var(--text-muted)',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
    lineHeight: '1.4',
    marginBottom: '6px',
  };

  const metaStyle = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '8px',
  };

  const dateStyle = {
    fontSize: '11px',
    color: 'var(--text-muted)',
    flexShrink: 0,
  };

  const actionsStyle = {
    position: 'absolute',
    top: '8px',
    right: '8px',
    display: showActions ? 'flex' : 'none',
    gap: '2px',
    background: 'var(--bg-surface)',
    borderRadius: 'var(--radius-sm)',
    padding: '2px',
    boxShadow: 'var(--shadow-sm)',
    border: '1px solid var(--border-subtle)',
  };

  const actionBtnStyle = {
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    padding: '3px 5px',
    borderRadius: '4px',
    fontSize: '13px',
    color: 'var(--text-muted)',
    transition: 'background var(--transition)',
  };

  return (
    <div
      style={cardStyle}
      onClick={() => onSelect(note.id)}
      onMouseEnter={(e) => {
        setShowActions(true);
        if (!isActive) e.currentTarget.style.background = 'var(--bg-hover)';
      }}
      onMouseLeave={(e) => {
        setShowActions(false);
        if (!isActive) e.currentTarget.style.background = 'transparent';
      }}
    >
      <div style={titleStyle}>
        {note.isPinned && <span style={{ marginRight: '4px', fontSize: '11px' }}>📌</span>}
        {note.title || 'Untitled Note'}
      </div>

      <div style={previewStyle}>
        {getPreviewText(note.content) || 'No content yet…'}
      </div>

      {note.tags?.length > 0 && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px', marginBottom: '6px' }}>
          {note.tags.slice(0, 3).map((tag) => (
            <TagBadge key={tag.id} tag={tag} small />
          ))}
          {note.tags.length > 3 && (
            <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
              +{note.tags.length - 3}
            </span>
          )}
        </div>
      )}

      <div style={metaStyle}>
        <span style={dateStyle}>{formatDate(note.updatedAt)}</span>
      </div>

      <div style={actionsStyle} onClick={(e) => e.stopPropagation()}>
        <button
          style={actionBtnStyle}
          onClick={() => onTogglePin(note.id)}
          title={note.isPinned ? 'Unpin' : 'Pin'}
          onMouseEnter={(e) => (e.target.style.background = 'var(--bg-hover)')}
          onMouseLeave={(e) => (e.target.style.background = 'none')}
        >
          {note.isPinned ? '📌' : '📍'}
        </button>
        <button
          style={{ ...actionBtnStyle, color: '#e05555' }}
          onClick={() => {
            if (window.confirm(`Delete "${truncate(note.title, 30)}"?`)) {
              onDelete(note.id);
            }
          }}
          title="Delete note"
          onMouseEnter={(e) => (e.target.style.background = '#fde8e8')}
          onMouseLeave={(e) => (e.target.style.background = 'none')}
        >
          🗑
        </button>
      </div>
    </div>
  );
};

export default NoteCard;