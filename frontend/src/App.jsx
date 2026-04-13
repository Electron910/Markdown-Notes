import React, { useState, useEffect } from 'react';
import { useAuth } from './context/AuthContext';
import { NotesProvider } from './context/NotesContext';
import AuthPage from './components/Auth/AuthPage';
import Header from './components/Layout/Header';
import Sidebar from './components/Layout/Sidebar';
import NoteEditor from './components/Notes/NoteEditor';
import useNotes from './hooks/useNotes';
import './styles/global.css';

const AppShell = () => {
  const { activeNote, saveStatus, saveNoteNow } = useNotes();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) setSidebarOpen(false);
      else setSidebarOpen(true);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const overlayStyle = {
    position: 'fixed',
    inset: 0,
    background: 'rgba(0,0,0,0.3)',
    zIndex: 15,
    display: sidebarOpen && window.innerWidth < 768 ? 'block' : 'none',
  };

  const mainStyle = {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
    marginLeft: sidebarOpen ? 'var(--sidebar-width)' : '0',
    transition: 'margin-left var(--transition-md)',
    minWidth: 0,
  };

  return (
    <div
      style={{
        display: 'flex',
        height: '100vh',
        overflow: 'hidden',
        background: 'var(--bg-base)',
      }}
    >
      <Sidebar isOpen={sidebarOpen} />

      <div
        style={overlayStyle}
        onClick={() => setSidebarOpen(false)}
      />

      <div style={mainStyle}>
        <Header
          saveStatus={saveStatus}
          activeNote={activeNote}
          onSave={() => saveNoteNow()}
          sidebarOpen={sidebarOpen}
          onToggleSidebar={() => setSidebarOpen((s) => !s)}
        />
        <div
          style={{
            flex: 1,
            display: 'flex',
            overflow: 'hidden',
          }}
        >
          <NoteEditor />
        </div>
      </div>
    </div>
  );
};

const App = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div
        style={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'var(--bg-base)',
          flexDirection: 'column',
          gap: '16px',
        }}
      >
        <div
          style={{
            width: '40px',
            height: '40px',
            border: '3px solid var(--border-color)',
            borderTopColor: 'var(--color-primary)',
            borderRadius: '50%',
            animation: 'spin 0.8s linear infinite',
          }}
        />
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
        <span
          style={{ color: 'var(--text-muted)', fontSize: '14px' }}
        >
          Loading…
        </span>
      </div>
    );
  }

  if (!user) return <AuthPage />;

  return (
    <NotesProvider>
      <AppShell />
    </NotesProvider>
  );
};

export default App;