import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import Button from '../UI/Button';

const SaveStatusIndicator = ({ status }) => {
  const configs = {
    saved: { label: 'Saved', color: 'var(--color-primary-dark)', dot: '#9AB17A' },
    saving: { label: 'Saving…', color: 'var(--text-muted)', dot: '#C3CC9B' },
    unsaved: { label: 'Unsaved', color: '#d4a017', dot: '#d4a017' },
    error: { label: 'Save failed', color: '#e05555', dot: '#e05555' },
  };

  const config = configs[status] || configs.saved;

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '6px',
        fontSize: '12px',
        color: config.color,
        fontWeight: '500',
      }}
    >
      <span
        style={{
          width: '6px',
          height: '6px',
          borderRadius: '50%',
          background: config.dot,
          display: 'inline-block',
          animation: status === 'saving' ? 'pulse 1s ease-in-out infinite' : 'none',
        }}
      />
      {config.label}
    </div>
  );
};

const Header = ({ saveStatus, activeNote, onSave, sidebarOpen, onToggleSidebar }) => {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();

  const headerStyle = {
    height: 'var(--header-height)',
    borderBottom: '1px solid var(--border-subtle)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '0 20px',
    background: 'var(--bg-surface)',
    flexShrink: 0,
    gap: '12px',
    position: 'sticky',
    top: 0,
    zIndex: 10,
  };

  const leftStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    flex: 1,
    minWidth: 0,
  };

  const titleStyle = {
    fontSize: '15px',
    fontWeight: '600',
    color: 'var(--text-primary)',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
    maxWidth: '300px',
  };

  const rightStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    flexShrink: 0,
  };

  const avatarStyle = {
    width: '30px',
    height: '30px',
    borderRadius: '50%',
    background: 'var(--color-primary)',
    color: '#fff',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '13px',
    fontWeight: '600',
    flexShrink: 0,
  };

  return (
    <>
      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }
      `}</style>
      <header style={headerStyle}>
        <div style={leftStyle}>
          <Button
            variant="ghost"
            size="icon"
            onClick={onToggleSidebar}
            title={sidebarOpen ? 'Close sidebar' : 'Open sidebar'}
          >
            ☰
          </Button>

          {activeNote && (
            <>
              <span style={{ color: 'var(--border-color)', flexShrink: 0 }}>|</span>
              <span style={titleStyle}>{activeNote.title || 'Untitled Note'}</span>
              <SaveStatusIndicator status={saveStatus} />
            </>
          )}
        </div>

        <div style={rightStyle}>
          {activeNote && (
            <Button variant="primary" size="sm" onClick={onSave} title="Save note (Ctrl+S)">
              💾 Save
            </Button>
          )}

          <Button variant="ghost" size="icon" onClick={toggleTheme} title="Toggle theme">
            {theme === 'light' ? '🌙' : '☀️'}
          </Button>

          <div
            style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'default' }}
            title={user?.email}
          >
            <div style={avatarStyle}>
              {user?.username?.charAt(0).toUpperCase()}
            </div>
            <span
              style={{
                fontSize: '13px',
                color: 'var(--text-secondary)',
                fontWeight: '500',
                display: window.innerWidth > 640 ? 'block' : 'none',
              }}
            >
              {user?.username}
            </span>
          </div>

          <Button variant="ghost" size="sm" onClick={logout} title="Sign out">
            Sign out
          </Button>
        </div>
      </header>
    </>
  );
};

export default Header;