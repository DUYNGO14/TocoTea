export function getSiteOrigin(value = process.env.SITE_URL, env = process.env) {
  const productionDomain = env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  const origin = value?.trim() ||
    (env.VERCEL_ENV === "production" && productionDomain ? `https://${productionDomain}` : undefined);
  if (!origin) return undefined;
  const url = new URL(origin);
  if (!["https:", "http:"].includes(url.protocol) || url.pathname !== "/" ||
      url.search || url.hash || url.username || url.password) {
    throw new Error("SITE_URL must be a public HTTP(S) origin without a path, query, or credentials.");
  }
  return url.origin;
}

export function serializeJsonLd(data) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
