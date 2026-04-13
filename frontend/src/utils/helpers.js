export const formatDate = (dateString) => {
  const date = new Date(dateString);
  const now = new Date();
  const diff = now - date;

  const minute = 60 * 1000;
  const hour = 60 * minute;
  const day = 24 * hour;
  const week = 7 * day;

  if (diff < minute) return 'just now';
  if (diff < hour) return `${Math.floor(diff / minute)}m ago`;
  if (diff < day) return `${Math.floor(diff / hour)}h ago`;
  if (diff < week) return `${Math.floor(diff / day)}d ago`;

  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
};

export const getPreviewText = (content, maxLength = 100) => {
  const stripped = content
    .replace(/#{1,6}\s+/g, '')
    .replace(/\*\*(.*?)\*\*/g, '\$1')
    .replace(/\*(.*?)\*/g, '\$1')
    .replace(/`{1,3}[\s\S]*?`{1,3}/g, '')
    .replace(/$$([^$$]+)\]\([^)]+\)/g, '\$1')
    .replace(/^\s*[-*+]\s+/gm, '')
    .replace(/^\s*\d+\.\s+/gm, '')
    .replace(/\n+/g, ' ')
    .trim();

  return stripped.length > maxLength ? stripped.slice(0, maxLength) + '…' : stripped;
};

export const truncate = (str, max = 40) => {
  if (!str) return '';
  return str.length > max ? str.slice(0, max) + '…' : str;
};

export const TAG_COLORS = [
  '#9AB17A', '#C3CC9B', '#E4DFB5', '#FBE8CE',
  '#a8c5a0', '#c4b7d4', '#f0c4a0', '#a0c4c8',
];