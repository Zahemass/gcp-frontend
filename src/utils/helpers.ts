export const fmtDate = (iso?: string) =>
  iso ? new Date(iso).toLocaleString() : '-';

export const truncate = (s = '', n = 160) =>
  s.length > n ? s.slice(0, n - 1) + '…' : s;

export const bytesFromKB = (kb: number) => kb * 1024;

export const cls = (...parts: Array<string | false | null | undefined>) =>
  parts.filter(Boolean).join(' ');
