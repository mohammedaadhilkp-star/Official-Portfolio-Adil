export function isCanonicalUrl(value) {
  if (typeof value !== "string" || !/^https?:\/\//i.test(value) || /[\s\\#]/.test(value)) return false;
  try {
    const url = new URL(value);
    return Boolean(url.hostname && !url.username && !url.password);
  } catch {
    return false;
  }
}

export function canonicalFor(value, fallback) {
  return value?.trim() || fallback;
}
