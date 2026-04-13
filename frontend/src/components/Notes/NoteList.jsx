import React from 'react';
import NoteCard from './NoteCard';

const NoteList = ({ notes, activeNoteId, loading, onSelect, onDelete, onTogglePin }) => {
  if (loading) {
    return (
      <div style={{ padding: '24px 16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            style={{
              height: '72px',
              background: 'var(--bg-elevated)',
              borderRadius: 'var(--radius-md)',
              margin: '2px 8px',
              animation: 'shimmer 1.5s ease-in-out infinite',
            }}
          />
        ))}
        <style>{`
          @keyframes shimmer {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.4; }
          }
        `}</style>
      </div>
    );
  }

  if (notes.length === 0) {
    return (
      <div
        style={{
          padding: '40px 16px',
          textAlign: 'center',
          color: 'var(--text-muted)',
        }}
      >
        <div style={{ fontSize: '32px', marginBottom: '12px' }}>📄</div>
        <div style={{ fontSize: '14px', fontWeight: '500', marginBottom: '4px' }}>
          No notes yet
        </div>
        <div style={{ fontSize: '12px' }}>
          Create your first note to get started
        </div>
      </div>
    );
  }

  return (
    <div style={{ paddingBottom: '8px' }}>
      {notes.map((note) => (
        <NoteCard
          key={note.id}
          note={note}
          isActive={note.id === activeNoteId}
          onSelect={onSelect}
          onDelete={onDelete}
          onTogglePin={onTogglePin}
        />
      ))}
    </div>
  );
};

export default NoteList;