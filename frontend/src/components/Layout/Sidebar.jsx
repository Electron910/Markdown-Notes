import React, { useState } from 'react';
import useNotes from '../../hooks/useNotes';
import SearchBar from '../UI/SearchBar';
import NoteList from '../Notes/NoteList';
import TagBadge from '../UI/TagBadge';
import Button from '../UI/Button';
import Modal from '../UI/Modal';
import { TAG_COLORS } from '../../utils/helpers';
import useDebounce from '../../hooks/useDebounce';

const Sidebar = ({ isOpen }) => {
  const {
    notes,
    tags,
    activeNote,
    loading,
    pagination,
    filters,
    setFilters,
    createNote,
    selectNote,
    deleteNote,
    togglePin,
    createTag,
    deleteTag,
    fetchNotes,
  } = useNotes();

  const [searchInput, setSearchInput] = useState(filters.search);
  const [tagModalOpen, setTagModalOpen] = useState(false);
  const [newTagName, setNewTagName] = useState('');
  const [newTagColor, setNewTagColor] = useState('#9AB17A');

  const debouncedSearch = useDebounce(searchInput, 400);

  React.useEffect(() => {
    setFilters((prev) => ({ ...prev, search: debouncedSearch, page: 1 }));
  }, [debouncedSearch]);

  const handleCreateTag = async () => {
    if (!newTagName.trim()) return;
    await createTag({ name: newTagName.trim(), color: newTagColor });
    setNewTagName('');
    setNewTagColor('#9AB17A');
    setTagModalOpen(false);
  };

  const sidebarStyle = {
    position: 'fixed',
    left: isOpen ? 0 : '-var(--sidebar-width)',
    top: 0,
    bottom: 0,
    width: 'var(--sidebar-width)',
    background: 'var(--bg-sidebar)',
    borderRight: '1px solid var(--border-subtle)',
    display: 'flex',
    flexDirection: 'column',
    zIndex: 20,
    transform: isOpen ? 'translateX(0)' : 'translateX(-100%)',
    transition: 'transform var(--transition-md)',
    overflow: 'hidden',
  };

  const topSectionStyle = {
    padding: '16px',
    borderBottom: '1px solid var(--border-subtle)',
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
    flexShrink: 0,
  };

  const brandStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '4px 0 8px',
  };

  const brandTextStyle = {
    fontSize: '16px',
    fontWeight: '700',
    color: 'var(--text-primary)',
    letterSpacing: '-0.3px',
  };

  const sectionLabelStyle = {
    fontSize: '11px',
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: '0.8px',
    color: 'var(--text-muted)',
    padding: '12px 16px 6px',
  };

  const tagSectionStyle = {
    padding: '0 12px 12px',
    flexShrink: 0,
  };

  const tagRowStyle = {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '6px',
    padding: '4px 0',
  };

  const notesCountStyle = {
    padding: '0 16px 8px',
    fontSize: '12px',
    color: 'var(--text-muted)',
  };

  const inputStyle = {
    padding: '8px 12px',
    background: 'var(--bg-surface)',
    border: '1px solid var(--border-color)',
    borderRadius: 'var(--radius-sm)',
    fontSize: '13px',
    color: 'var(--text-primary)',
    outline: 'none',
    width: '100%',
  };

  return (
    <>
      <aside style={sidebarStyle}>
        <div style={topSectionStyle}>
          <div style={brandStyle}>
            <span style={{ fontSize: '20px' }}>📝</span>
            <span style={brandTextStyle}>Markdown Notes</span>
          </div>

          <Button
            variant="primary"
            size="md"
            onClick={createNote}
            style={{ width: '100%', justifyContent: 'center' }}
          >
            + New Note
          </Button>

          <SearchBar
            value={searchInput}
            onChange={setSearchInput}
            placeholder="Search notes…"
          />
        </div>

        <div style={tagSectionStyle}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 4px 6px' }}>
            <span
              style={{
                fontSize: '11px',
                fontWeight: '600',
                textTransform: 'uppercase',
                letterSpacing: '0.8px',
                color: 'var(--text-muted)',
              }}
            >
              Tags
            </span>
            <Button variant="ghost" size="sm" onClick={() => setTagModalOpen(true)} style={{ fontSize: '11px', padding: '2px 6px', height: 'auto' }}>
              + Add
            </Button>
          </div>

          <div style={tagRowStyle}>
            <TagBadge
              tag={{ id: '', name: 'All Notes', color: '#9AB17A' }}
              onClick={() => setFilters((p) => ({ ...p, tagId: '', page: 1 }))}
              small
            />
            {tags.map((tag) => (
              <TagBadge
                key={tag.id}
                tag={tag}
                onClick={() =>
                  setFilters((p) => ({
                    ...p,
                    tagId: p.tagId === tag.id ? '' : tag.id,
                    page: 1,
                  }))
                }
                onRemove={(id) => deleteTag(id)}
                small
              />
            ))}
          </div>
        </div>

        <div style={sectionLabelStyle}>Notes</div>

        {pagination && (
          <div style={notesCountStyle}>
            {pagination.total} {pagination.total === 1 ? 'note' : 'notes'}
            {filters.search && ` matching "${filters.search}"`}
          </div>
        )}

        <div style={{ flex: 1, overflowY: 'auto' }}>
          <NoteList
            notes={notes}
            activeNoteId={activeNote?.id}
            loading={loading}
            onSelect={selectNote}
            onDelete={deleteNote}
            onTogglePin={togglePin}
          />

          {pagination?.hasNext && (
            <div style={{ padding: '12px 16px' }}>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setFilters((p) => ({ ...p, page: p.page + 1 }));
                  fetchNotes({ ...filters, page: filters.page + 1 });
                }}
                style={{ width: '100%', justifyContent: 'center', color: 'var(--color-primary-dark)' }}
              >
                Load more…
              </Button>
            </div>
          )}
        </div>
      </aside>

      <Modal
        isOpen={tagModalOpen}
        onClose={() => setTagModalOpen(false)}
        title="Create New Tag"
        width="360px"
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <label
              style={{ display: 'block', fontSize: '13px', fontWeight: '500', color: 'var(--text-secondary)', marginBottom: '6px' }}
            >
              Tag Name
            </label>
            <input
              type="text"
              value={newTagName}
              onChange={(e) => setNewTagName(e.target.value)}
              placeholder="e.g. Work, Personal, Ideas…"
              style={inputStyle}
              onFocus={(e) => (e.target.style.borderColor = 'var(--color-primary)')}
              onBlur={(e) => (e.target.style.borderColor = 'var(--border-color)')}
              onKeyDown={(e) => e.key === 'Enter' && handleCreateTag()}
              autoFocus
            />
          </div>

          <div>
            <label
              style={{ display: 'block', fontSize: '13px', fontWeight: '500', color: 'var(--text-secondary)', marginBottom: '8px' }}
            >
              Color
            </label>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {TAG_COLORS.map((color) => (
                <button
                  key={color}
                  onClick={() => setNewTagColor(color)}
                  style={{
                    width: '28px',
                    height: '28px',
                    borderRadius: '50%',
                    background: color,
                    border: newTagColor === color ? '3px solid var(--text-primary)' : '3px solid transparent',
                    cursor: 'pointer',
                    transition: 'transform var(--transition)',
                  }}
                  onMouseEnter={(e) => (e.target.style.transform = 'scale(1.15)')}
                  onMouseLeave={(e) => (e.target.style.transform = '')}
                />
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end', marginTop: '4px' }}>
            <Button variant="secondary" onClick={() => setTagModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleCreateTag} disabled={!newTagName.trim()}>
              Create Tag
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
};

export default Sidebar;