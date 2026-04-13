import React from 'react';

const variants = {
  primary: {
    background: 'var(--color-primary)',
    color: 'var(--text-on-primary)',
    border: 'none',
  },
  secondary: {
    background: 'var(--bg-elevated)',
    color: 'var(--text-primary)',
    border: '1px solid var(--border-color)',
  },
  ghost: {
    background: 'transparent',
    color: 'var(--text-secondary)',
    border: 'none',
  },
  danger: {
    background: '#e05555',
    color: '#ffffff',
    border: 'none',
  },
};

const sizes = {
  sm: { padding: '4px 10px', fontSize: '13px', height: '28px' },
  md: { padding: '6px 16px', fontSize: '14px', height: '36px' },
  lg: { padding: '10px 24px', fontSize: '15px', height: '44px' },
  icon: { padding: '6px', fontSize: '14px', height: '32px', width: '32px' },
};

const Button = ({
  children,
  variant = 'secondary',
  size = 'md',
  onClick,
  disabled = false,
  title,
  style = {},
  type = 'button',
}) => {
  const baseStyle = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '6px',
    borderRadius: 'var(--radius-sm)',
    fontWeight: '500',
    cursor: disabled ? 'not-allowed' : 'pointer',
    opacity: disabled ? 0.5 : 1,
    transition: 'all var(--transition)',
    whiteSpace: 'nowrap',
    flexShrink: 0,
    ...variants[variant],
    ...sizes[size],
    ...style,
  };

  return (
    <button
      type={type}
      style={baseStyle}
      onClick={onClick}
      disabled={disabled}
      title={title}
      onMouseEnter={(e) => {
        if (!disabled) {
          e.currentTarget.style.filter = 'brightness(0.92)';
          e.currentTarget.style.transform = 'translateY(-1px)';
        }
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.filter = '';
        e.currentTarget.style.transform = '';
      }}
    >
      {children}
    </button>
  );
};

export default Button;