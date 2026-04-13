import React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeHighlight from 'rehype-highlight';
import rehypeRaw from 'rehype-raw';

const PreviewPanel = ({ content, title }) => {
  const panelStyle = {
    flex: 1,
    minWidth: 0,
    overflow: 'auto',
    background: 'var(--bg-base)',
    display: 'flex',
    flexDirection: 'column',
  };

  const headerStyle = {
    padding: '20px 28px 12px',
    borderBottom: '1px solid var(--border-subtle)',
    flexShrink: 0,
  };

  const previewTitleStyle = {
    fontSize: '22px',
    fontWeight: '700',
    color: 'var(--text-primary)',
    lineHeight: '1.3',
  };

  const labelStyle = {
    fontSize: '11px',
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: '1px',
    color: 'var(--text-muted)',
    marginBottom: '8px',
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
  };

  const contentStyle = {
    flex: 1,
    padding: '20px 28px 40px',
    overflowY: 'auto',
  };

  const emptyStyle = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
    color: 'var(--text-muted)',
    gap: '8px',
    padding: '40px',
  };

  const mdComponents = {
    h1: ({ children }) => (
      <h1
        style={{
          fontSize: '28px',
          fontWeight: '700',
          color: 'var(--text-primary)',
          marginBottom: '16px',
          marginTop: '28px',
          paddingBottom: '8px',
          borderBottom: '2px solid var(--color-secondary)',
          lineHeight: '1.3',
        }}
      >
        {children}
      </h1>
    ),
    h2: ({ children }) => (
      <h2
        style={{
          fontSize: '22px',
          fontWeight: '600',
          color: 'var(--text-primary)',
          marginBottom: '12px',
          marginTop: '24px',
          paddingBottom: '6px',
          borderBottom: '1px solid var(--border-subtle)',
        }}
      >
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3
        style={{
          fontSize: '18px',
          fontWeight: '600',
          color: 'var(--text-primary)',
          marginBottom: '10px',
          marginTop: '20px',
        }}
      >
        {children}
      </h3>
    ),
    h4: ({ children }) => (
      <h4
        style={{
          fontSize: '16px',
          fontWeight: '600',
          color: 'var(--text-secondary)',
          marginBottom: '8px',
          marginTop: '16px',
        }}
      >
        {children}
      </h4>
    ),
    p: ({ children }) => (
      <p
        style={{
          marginBottom: '14px',
          lineHeight: '1.8',
          color: 'var(--text-primary)',
          fontSize: '15px',
        }}
      >
        {children}
      </p>
    ),
    strong: ({ children }) => (
      <strong style={{ fontWeight: '600', color: 'var(--text-primary)' }}>{children}</strong>
    ),
    em: ({ children }) => (
      <em style={{ fontStyle: 'italic', color: 'var(--text-secondary)' }}>{children}</em>
    ),
    ul: ({ children }) => (
      <ul
        style={{
          paddingLeft: '22px',
          marginBottom: '14px',
          display: 'flex',
          flexDirection: 'column',
          gap: '4px',
        }}
      >
        {children}
      </ul>
    ),
    ol: ({ children }) => (
      <ol
        style={{
          paddingLeft: '22px',
          marginBottom: '14px',
          display: 'flex',
          flexDirection: 'column',
          gap: '4px',
        }}
      >
        {children}
      </ol>
    ),
    li: ({ children }) => (
      <li style={{ color: 'var(--text-primary)', lineHeight: '1.7', fontSize: '15px' }}>
        {children}
      </li>
    ),
    code: ({ inline, children, className }) => {
      if (inline) {
        return (
          <code
            style={{
              background: 'var(--bg-elevated)',
              color: 'var(--color-primary-darker)',
              padding: '2px 6px',
              borderRadius: '4px',
              fontSize: '13px',
              fontFamily: 'var(--font-mono)',
              border: '1px solid var(--border-color)',
            }}
          >
            {children}
          </code>
        );
      }
      return (
        <code className={className} style={{ fontFamily: 'var(--font-mono)', fontSize: '13px' }}>
          {children}
        </code>
      );
    },
    pre: ({ children }) => (
      <pre
        style={{
          background: 'var(--bg-elevated)',
          border: '1px solid var(--border-color)',
          borderRadius: 'var(--radius-md)',
          padding: '16px 20px',
          marginBottom: '16px',
          overflowX: 'auto',
          fontSize: '13px',
          lineHeight: '1.6',
          fontFamily: 'var(--font-mono)',
        }}
      >
        {children}
      </pre>
    ),
    a: ({ children, href }) => (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        style={{
          color: 'var(--color-primary-dark)',
          textDecoration: 'underline',
          textDecorationColor: 'var(--color-primary-light)',
          fontWeight: '500',
        }}
      >
        {children}
      </a>
    ),
    blockquote: ({ children }) => (
      <blockquote
        style={{
          borderLeft: '4px solid var(--color-primary)',
          paddingLeft: '16px',
          margin: '0 0 14px 0',
          color: 'var(--text-secondary)',
          fontStyle: 'italic',
          background: 'var(--bg-elevated)',
          padding: '12px 16px',
          borderRadius: '0 var(--radius-sm) var(--radius-sm) 0',
        }}
      >
        {children}
      </blockquote>
    ),
    hr: () => (
      <hr
        style={{
          border: 'none',
          borderTop: '2px solid var(--border-subtle)',
          margin: '24px 0',
        }}
      />
    ),
    table: ({ children }) => (
      <div style={{ overflowX: 'auto', marginBottom: '16px' }}>
        <table
          style={{
            width: '100%',
            borderCollapse: 'collapse',
            fontSize: '14px',
          }}
        >
          {children}
        </table>
      </div>
    ),
    th: ({ children }) => (
      <th
        style={{
          padding: '8px 12px',
          background: 'var(--bg-elevated)',
          border: '1px solid var(--border-color)',
          fontWeight: '600',
          textAlign: 'left',
          color: 'var(--text-secondary)',
          fontSize: '13px',
        }}
      >
        {children}
      </th>
    ),
    td: ({ children }) => (
      <td
        style={{
          padding: '8px 12px',
          border: '1px solid var(--border-subtle)',
          color: 'var(--text-primary)',
          fontSize: '14px',
        }}
      >
        {children}
      </td>
    ),
  };

  return (
    <div style={panelStyle}>
      <div style={headerStyle}>
        <div style={labelStyle}>
          <span>👁</span> Preview
        </div>
        {title && <div style={previewTitleStyle}>{title}</div>}
      </div>

      <div style={contentStyle}>
        {content.trim() ? (
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            rehypePlugins={[rehypeHighlight, rehypeRaw]}
            components={mdComponents}
          >
            {content}
          </ReactMarkdown>
        ) : (
          <div style={emptyStyle}>
            <span style={{ fontSize: '40px' }}>✍️</span>
            <span style={{ fontSize: '15px', fontWeight: '500' }}>Nothing to preview yet</span>
            <span style={{ fontSize: '13px' }}>Start typing Markdown in the editor</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default PreviewPanel;