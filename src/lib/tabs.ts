/**
 * The tab a key moves to in a horizontal APG tablist (automatic activation): Left and Right wrap,
 * Home and End jump to the ends. Any other key returns null and is left to the browser.
 */
export function tabForKey(key: string, current: number, count: number): number | null {
  if (key === 'ArrowRight') return (current + 1) % count;
  if (key === 'ArrowLeft') return (current - 1 + count) % count;
  if (key === 'Home') return 0;
  if (key === 'End') return count - 1;
  return null;
}
