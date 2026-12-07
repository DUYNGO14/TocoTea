import { productPath } from "./catalog";
import { products } from "./product-catalog";
import { getSiteOrigin } from "../lib/seo.mjs";

export default function sitemap() {
  const origin = getSiteOrigin();
  if (!origin) return [];
  return [
    { url: `${origin}/` },
    ...products.map((product) => ({
      url: `${origin}${productPath(product)}`,
      images: [new URL(product.image.src, origin).href],
    })),
  ];
}
