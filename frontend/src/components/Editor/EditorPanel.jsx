import React, { useRef, useEffect } from 'react';
import Toolbar from './Toolbar';

const EditorPanel = ({ value, onChange, title, onTitleChange }) => {
  const textareaRef = useRef(null);

  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
  }, [value]);

  const panelStyle = {
    display: 'flex',
    flexDirection: 'column',
    flex: 1,
    minWidth: 0,
    borderRight: '1px solid var(--border-subtle)',
    background: 'var(--bg-surface)',
    overflow: 'hidden',
  };

  const titleInputStyle = {
    width: '100%',
    padding: '20px 24px 12px',
    fontSize: '22px',
    fontWeight: '700',
    color: 'var(--text-primary)',
    background: 'transparent',
    border: 'none',
    outline: 'none',
    fontFamily: 'var(--font-sans)',
    borderBottom: '1px solid var(--border-subtle)',
    flexShrink: 0,
  };

  const textareaStyle = {
    flex: 1,
    padding: '20px 24px',
    fontSize: '14px',
    lineHeight: '1.75',
    color: 'var(--text-primary)',
    background: 'transparent',
    border: 'none',
    outline: 'none',
    resize: 'none',
    fontFamily: 'var(--font-mono)',
    overflow: 'auto',
    tabSize: 2,
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const el = textareaRef.current;
      const start = el.selectionStart;
      const end = el.selectionEnd;
      const newVal = value.slice(0, start) + '  ' + value.slice(end);
      onChange(newVal);
      setTimeout(() => el.setSelectionRange(start + 2, start + 2), 0);
    }
  };

  return (
    <div style={panelStyle}>
      <input
        type="text"
        value={title}
        onChange={(e) => onTitleChange(e.target.value)}
        placeholder="Note title…"
        style={titleInputStyle}
        spellCheck
      />

      <Toolbar textareaRef={textareaRef} value={value} onChange={onChange} />

      <textarea
        ref={textareaRef}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={`Start writing in Markdown…\n\n# Heading 1\n## Heading 2\n\n**bold** _italic_\n\n- List item\n- Another item\n\n\`inline code\`\n\n[Link text](https://example.com)`}
        style={textareaStyle}
        spellCheck
      />
    </div>
  );
};

export default EditorPanel;