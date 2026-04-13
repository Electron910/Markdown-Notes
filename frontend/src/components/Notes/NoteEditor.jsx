import React, { useState, useEffect, useCallback } from 'react';
import useNotes from '../../hooks/useNotes';
import EditorPanel from '../Editor/EditorPanel';
import PreviewPanel from '../Editor/PreviewPanel';
import Button from '../UI/Button';
import Modal from '../UI/Modal';
import TagBadge from '../UI/TagBadge';
import { notesApi } from '../../api/notesApi';
import { formatDate } from '../../utils/helpers';

const NoteEditor = () => {
  const { activeNote, updateActiveNote, saveNoteNow, tags, updateNoteTags } = useNotes();

  const [localTitle, setLocalTitle] = useState('');
  const [localContent, setLocalContent] = useState('');
  const [viewMode, setViewMode] = useState('split');
  const [tagModalOpen, setTagModalOpen] = useState(false);
  const [versionModalOpen, setVersionModalOpen] = useState(false);
  const [versions, setVersions] = useState([]);
  const [versionsLoading, setVersionsLoading] = useState(false);

  useEffect(() => {
    if (activeNote) {
      setLocalTitle(activeNote.title || '');
      setLocalContent(activeNote.content || '');
    }
  }, [activeNote?.id]);

  useEffect(() => {
    const handleSave = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 's') {
        e.preventDefault();
        saveNoteNow({ title: localTitle, content: localContent });
      }
    };
    window.addEventListener('keydown', handleSave);
    return () => window.removeEventListener('keydown', handleSave);
  }, [localTitle, localContent, saveNoteNow]);

  const handleTitleChange = useCallback(
    (val) => {
      setLocalTitle(val);
      updateActiveNote({ title: val });
    },
    [updateActiveNote]
  );

  const handleContentChange = useCallback(
    (val) => {
      setLocalContent(val);
      updateActiveNote({ content: val });
    },
    [updateActiveNote]
  );

  const loadVersions = async () => {
    if (!activeNote) return;
    setVersionsLoading(true);
    try {
      const res = await notesApi.getVersions(activeNote.id);
      setVersions(res.data.data);
    } catch (err) {
      console.error('Failed to load versions:', err);
    } finally {
      setVersionsLoading(false);
    }
  };

  const handleOpenVersions = () => {
    loadVersions();
    setVersionModalOpen(true);
  };

  const handleRestoreVersion = async (versionId) => {
    if (!activeNote) return;
    try {
      const res = await notesApi.restoreVersion(activeNote.id, versionId);
      const restored = res.data.data;
      setLocalTitle(restored.title);
      setLocalContent(restored.content);
      updateActiveNote({ title: restored.title, content: restored.content });
      setVersionModalOpen(false);
    } catch (err) {
      console.error('Failed to restore version:', err);
    }
  };

  const handleTagToggle = (tagId) => {
    const currentTagIds = activeNote?.tags?.map((t) => t.id) || [];
    const updated = currentTagIds.includes(tagId)
      ? currentTagIds.filter((id) => id !== tagId)
      : [...currentTagIds, tagId];
    updateNoteTags(updated);
  };

  if (!activeNote) {
    return (
      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'var(--bg-base)',
          color: 'var(--text-muted)',
          gap: '16px',
          padding: '40px',
        }}
      >
        <div style={{ fontSize: '64px', opacity: 0.4 }}>📝</div>
        <div
          style={{
            fontSize: '20px',
            fontWeight: '600',
            color: 'var(--text-secondary)',
          }}
        >
          Select or create a note
        </div>
        <div style={{ fontSize: '14px', textAlign: 'center', maxWidth: '300px', lineHeight: '1.6' }}>
          Pick a note from the sidebar or click{' '}
          <strong style={{ color: 'var(--color-primary-dark)' }}>+ New Note</strong> to get started
        </div>
      </div>
    );
  }

  const toolbarStyle = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '8px 16px',
    borderBottom: '1px solid var(--border-subtle)',
    background: 'var(--bg-surface)',
    flexShrink: 0,
    gap: '10px',
  };

  const viewToggleStyle = {
    display: 'flex',
    background: 'var(--bg-elevated)',
    borderRadius: 'var(--radius-sm)',
    padding: '2px',
    gap: '2px',
    border: '1px solid var(--border-color)',
  };

  const viewBtnStyle = (active) => ({
    padding: '4px 10px',
    borderRadius: '4px',
    fontSize: '12px',
    fontWeight: '500',
    cursor: 'pointer',
    border: 'none',
    background: active ? 'var(--bg-surface)' : 'transparent',
    color: active ? 'var(--text-primary)' : 'var(--text-muted)',
    boxShadow: active ? 'var(--shadow-sm)' : 'none',
    transition: 'all var(--transition)',
  });

  const editorContainerStyle = {
    flex: 1,
    display: 'flex',
    overflow: 'hidden',
  };

  const tagsSectionStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    padding: '6px 16px',
    borderBottom: '1px solid var(--border-subtle)',
    background: 'var(--bg-surface)',
    flexWrap: 'wrap',
    flexShrink: 0,
    minHeight: '40px',
  };

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <div style={toolbarStyle}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={viewToggleStyle}>
            {['editor', 'split', 'preview'].map((mode) => (
              <button
                key={mode}
                style={viewBtnStyle(viewMode === mode)}
                onClick={() => setViewMode(mode)}
              >
                {mode === 'editor' ? '✏️ Editor' : mode === 'split' ? '⬜ Split' : '👁 Preview'}
              </button>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span
            style={{ fontSize: '12px', color: 'var(--text-muted)' }}
            title="Last updated"
          >
            {formatDate(activeNote.updatedAt)}
          </span>

          <Button
            variant="ghost"
            size="sm"
            onClick={() => setTagModalOpen(true)}
            title="Manage tags"
          >
            🏷 Tags
          </Button>

          <Button
            variant="ghost"
            size="sm"
            onClick={handleOpenVersions}
            title="Version history"
          >
            🕐 History
          </Button>

          <Button
            variant="primary"
            size="sm"
            onClick={() => saveNoteNow({ title: localTitle, content: localContent })}
            title="Save (Ctrl+S)"
          >
            💾 Save
          </Button>
        </div>
      </div>

      {activeNote.tags?.length > 0 && (
        <div style={tagsSectionStyle}>
          <span style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: '500' }}>
            Tags:
          </span>
          {activeNote.tags.map((tag) => (
            <TagBadge
              key={tag.id}
              tag={tag}
              onRemove={() => handleTagToggle(tag.id)}
              small
            />
          ))}
        </div>
      )}

      <div style={editorContainerStyle}>
        {(viewMode === 'editor' || viewMode === 'split') && (
          <EditorPanel
            value={localContent}
            onChange={handleContentChange}
            title={localTitle}
            onTitleChange={handleTitleChange}
          />
        )}
        {(viewMode === 'preview' || viewMode === 'split') && (
          <PreviewPanel content={localContent} title={localTitle} />
        )}
      </div>

      <Modal
        isOpen={tagModalOpen}
        onClose={() => setTagModalOpen(false)}
        title="Manage Tags"
        width="400px"
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {tags.length === 0 ? (
            <div
              style={{
                textAlign: 'center',
                color: 'var(--text-muted)',
                fontSize: '14px',
                padding: '20px 0',
              }}
            >
              No tags yet. Create tags from the sidebar.
            </div>
          ) : (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {tags.map((tag) => {
                const isActive = activeNote.tags?.some((t) => t.id === tag.id);
                return (
                  <div
                    key={tag.id}
                    onClick={() => handleTagToggle(tag.id)}
                    style={{
                      cursor: 'pointer',
                      opacity: isActive ? 1 : 0.45,
                      transform: isActive ? 'scale(1.05)' : 'scale(1)',
                      transition: 'all var(--transition)',
                    }}
                    title={isActive ? `Remove "${tag.name}"` : `Add "${tag.name}"`}
                  >
                    <TagBadge tag={tag} />
                  </div>
                );
              })}
            </div>
          )}

          <div
            style={{
              fontSize: '12px',
              color: 'var(--text-muted)',
              padding: '8px 12px',
              background: 'var(--bg-elevated)',
              borderRadius: 'var(--radius-sm)',
            }}
          >
            Click a tag to toggle it on or off for this note.
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <Button variant="primary" onClick={() => setTagModalOpen(false)}>
              Done
            </Button>
          </div>
        </div>
      </Modal>

      <Modal
        isOpen={versionModalOpen}
        onClose={() => setVersionModalOpen(false)}
        title="Version History"
        width="520px"
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {versionsLoading ? (
            <div style={{ textAlign: 'center', padding: '24px', color: 'var(--text-muted)' }}>
              Loading versions…
            </div>
          ) : versions.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '24px', color: 'var(--text-muted)' }}>
              No versions saved yet.
            </div>
          ) : (
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
                maxHeight: '400px',
                overflowY: 'auto',
              }}
            >
              {versions.map((version, idx) => (
                <div
                  key={version.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '12px 14px',
                    background: 'var(--bg-elevated)',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontSize: '14px',
                        fontWeight: '500',
                        color: 'var(--text-primary)',
                        marginBottom: '3px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                      }}
                    >
                      {version.title || 'Untitled'}
                      {idx === 0 && (
                        <span
                          style={{
                            fontSize: '10px',
                            background: 'var(--color-primary)',
                            color: '#fff',
                            padding: '1px 6px',
                            borderRadius: '100px',
                            fontWeight: '600',
                          }}
                        >
                          Latest
                        </span>
                      )}
                    </div>
                    <div
                      style={{ fontSize: '12px', color: 'var(--text-muted)' }}
                    >
                      v{version.version_number} · {formatDate(version.saved_at)} ·{' '}
                      {version.content.length} chars
                    </div>
                  </div>
                  {idx !== 0 && (
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => {
                        if (
                          window.confirm(
                            `Restore to v${version.version_number}? Current content will be overwritten.`
                          )
                        ) {
                          handleRestoreVersion(version.id);
                        }
                      }}
                    >
                      Restore
                    </Button>
                  )}
                </div>
              ))}
            </div>
          )}

          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '4px' }}>
            <Button variant="secondary" onClick={() => setVersionModalOpen(false)}>
              Close
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default NoteEditor;