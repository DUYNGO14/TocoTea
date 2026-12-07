import { getSiteOrigin } from "../lib/seo.mjs";

export default function robots() {
  const origin = getSiteOrigin();
  return {
    rules: { userAgent: "*", allow: "/" },
    ...(origin && { sitemap: `${origin}/sitemap.xml` }),
  };
}
