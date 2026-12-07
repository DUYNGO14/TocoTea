export function getSiteOrigin(value = process.env.SITE_URL) {
  if (!value?.trim()) return undefined;
  const url = new URL(value.trim());
  if (!["https:", "http:"].includes(url.protocol) || url.pathname !== "/" ||
      url.search || url.hash || url.username || url.password) {
    throw new Error("SITE_URL must be a public HTTP(S) origin without a path, query, or credentials.");
  }
  return url.origin;
}

export function serializeJsonLd(data) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
