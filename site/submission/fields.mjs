// Validate the original string before the URL parser normalizes it.
export function sourceAddress(value) {
  if (typeof value !== "string" || /[\s\p{Cc}\\]/u.test(value)) return false;
  const authority = /^https?:\/\/([^/?#]+)/i.exec(value);
  if (!authority || authority[1].includes("@")) return false;
  try { return Boolean(new URL(value).hostname); } catch { return false; }
}
