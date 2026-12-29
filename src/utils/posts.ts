/** Dates in post files have no time, so they are read as UTC. Formatting in UTC keeps the same day. */
export const formatDate = (date: Date) =>
  date.toLocaleDateString('en-CA', { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' });

/** The start of a post as plain text: Markdown symbols, headings, pictures and code blocks are left out. */
export const preview = (markdown: string, maxLength = 220) => {
  const text = markdown
    .replace(/```[\s\S]*?```/g, '')
    .replace(/^#{1,6} .*$/gm, '')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/^\s*(?:[-*+>]|\d+\.) /gm, '')
    .replace(/\*\*|[*`]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  if (text.length <= maxLength) return text;
  // Cut at the last whole word that fits.
  return text.slice(0, text.lastIndexOf(' ', maxLength)) + '…';
};
