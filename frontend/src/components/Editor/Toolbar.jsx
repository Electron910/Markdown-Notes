import React from 'react';

const tools = [
  { label: 'B', title: 'Bold', syntax: '**', wrap: true, style: { fontWeight: '700' } },
  { label: 'I', title: 'Italic', syntax: '_', wrap: true, style: { fontStyle: 'italic' } },
  { label: 'H1', title: 'Heading 1', prefix: '# ', style: {} },
  { label: 'H2', title: 'Heading 2', prefix: '## ', style: {} },
  { label: 'H3', title: 'Heading 3', prefix: '### ', style: {} },
  { label: '—', title: 'Divider', isDivider: true },
  { label: '≡', title: 'Unordered list', prefix: '- ', style: {} },
  { label: '1.', title: 'Ordered list', prefix: '1. ', style: {} },
  { label: '—', title: 'Divider', isDivider: true },
  { label: '<>', title: 'Inline code', syntax: '`', wrap: true, style: { fontFamily: 'var(--font-mono)' } },
  { label: '```', title: 'Code block', block: true, style: { fontFamily: 'var(--font-mono)', fontSize: '11px' } },
  { label: '—', title: 'Divider', isDivider: true },
  { label: '🔗', title: 'Link', link: true, style: {} },
];

const Toolbar = ({ textareaRef, value, onChange }) => {
  const applyFormat = (tool) => {
    const el = textareaRef.current;
    if (!el) return;

    const start = el.selectionStart;
    const end = el.selectionEnd;
    const selected = value.slice(start, end);
    let newText = value;
    let newCursor = start;

    if (tool.wrap) {
      const s = tool.syntax;
      if (selected) {
        newText = value.slice(0, start) + s + selected + s + value.slice(end);
        newCursor = end + s.length * 2;
      } else {
        newText = value.slice(0, start) + s + s + value.slice(start);
        newCursor = start + s.length;
      }
    } else if (tool.prefix) {
      const lineStart = value.lastIndexOf('\n', start - 1) + 1;
      newText = value.slice(0, lineStart) + tool.prefix + value.slice(lineStart);
      newCursor = start + tool.prefix.length;
    } else if (tool.block) {
      const block = `\`\`\`\n${selected || 'code here'}\n\`\`\``;
      newText = value.slice(0, start) + block + value.slice(end);
      newCursor = start + 4;
    } else if (tool.link) {
      const linkText = selected || 'link text';
      const linkMd = `[${linkText}](url)`;
      newText = value.slice(0, start) + linkMd + value.slice(end);
      newCursor = start + linkMd.length;
    }

    onChange(newText);

    setTimeout(() => {
      el.focus();
      el.setSelectionRange(newCursor, newCursor);
    }, 0);
  };

  const toolbarStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '2px',
    padding: '6px 10px',
    borderBottom: '1px solid var(--border-subtle)',
    background: 'var(--bg-elevated)',
    flexWrap: 'wrap',
    flexShrink: 0,
  };

  const btnStyle = {
    padding: '4px 8px',
    background: 'none',
    border: 'none',
    borderRadius: 'var(--radius-sm)',
    cursor: 'pointer',
    fontSize: '12px',
    color: 'var(--text-secondary)',
    fontWeight: '500',
    transition: 'background var(--transition)',
    minWidth: '28px',
    height: '26px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  };

  const dividerStyle = {
    width: '1px',
    height: '16px',
    background: 'var(--border-color)',
    margin: '0 4px',
    flexShrink: 0,
  };

  return (
    <div style={toolbarStyle}>
      {tools.map((tool, i) =>
        tool.isDivider ? (
          <div key={i} style={dividerStyle} />
        ) : (
          <button
            key={i}
            title={tool.title}
            onClick={() => applyFormat(tool)}
            style={{ ...btnStyle, ...tool.style }}
            onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--bg-hover)')}
            onMouseLeave={(e) => (e.currentTarget.style.background = 'none')}
          >
            {tool.label}
          </button>
        )
      )}
    </div>
  );
};

export default Toolbar;