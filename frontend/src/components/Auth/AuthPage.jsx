import React, { useState } from 'react';
import LoginForm from './LoginForm';
import SignupForm from './SignupForm';

const AuthPage = () => {
  const [mode, setMode] = useState('login');

  const pageStyle = {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'var(--bg-base)',
    padding: '24px',
  };

  const cardStyle = {
    width: '100%',
    maxWidth: '420px',
    background: 'var(--bg-surface)',
    borderRadius: 'var(--radius-xl)',
    boxShadow: 'var(--shadow-lg)',
    border: '1px solid var(--border-color)',
    overflow: 'hidden',
  };

  const logoAreaStyle = {
    padding: '40px 40px 24px',
    textAlign: 'center',
    borderBottom: '1px solid var(--border-subtle)',
    background: 'linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-light) 100%)',
  };

  const logoStyle = {
    fontSize: '36px',
    marginBottom: '8px',
  };

  const appNameStyle = {
    fontSize: '22px',
    fontWeight: '700',
    color: '#fff',
    letterSpacing: '-0.3px',
  };

  const taglineStyle = {
    fontSize: '13px',
    color: 'rgba(255,255,255,0.8)',
    marginTop: '4px',
  };

  const tabsStyle = {
    display: 'flex',
    borderBottom: '1px solid var(--border-subtle)',
  };

  const tabStyle = (active) => ({
    flex: 1,
    padding: '14px',
    fontSize: '14px',
    fontWeight: '500',
    textAlign: 'center',
    cursor: 'pointer',
    background: active ? 'var(--bg-surface)' : 'var(--bg-elevated)',
    color: active ? 'var(--color-primary-dark)' : 'var(--text-muted)',
    borderBottom: active ? `2px solid var(--color-primary)` : '2px solid transparent',
    transition: 'all var(--transition)',
  });

  return (
    <div style={pageStyle}>
      <div style={cardStyle}>
        <div style={logoAreaStyle}>
          <div style={logoStyle}>📝</div>
          <div style={appNameStyle}>Markdown Notes</div>
          <div style={taglineStyle}>Write. Preview. Save.</div>
        </div>

        <div style={tabsStyle}>
          <div style={tabStyle(mode === 'login')} onClick={() => setMode('login')}>
            Sign In
          </div>
          <div style={tabStyle(mode === 'signup')} onClick={() => setMode('signup')}>
            Create Account
          </div>
        </div>

        <div style={{ padding: '32px 40px' }}>
          {mode === 'login' ? (
            <LoginForm onSwitchToSignup={() => setMode('signup')} />
          ) : (
            <SignupForm onSwitchToLogin={() => setMode('login')} />
          )}
        </div>
      </div>
    </div>
  );
};

export default AuthPage;