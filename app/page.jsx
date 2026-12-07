import Storefront from "./storefront";
import { menuGroups } from "./catalog";
import { getSiteOrigin, serializeJsonLd } from "../lib/seo.mjs";

const origin = getSiteOrigin();
const shareOrigin = origin ?? "https://tocotea.vercel.app";
const shareImage = {
  url: new URL("/tocotea-share.jpg", shareOrigin).href,
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: "TocoTea – Trà ngon, vị riêng",
};
const title = "TocoTea | Trà sữa, trà trái cây, trà hoa và cà phê";
const count = menuGroups.reduce((total, group) => total + group.items.length, 0);
const description = `Khám phá thực đơn ${count} món của TocoTea, từ trà sữa, trà trái cây, trà hoa đến cà phê. Chọn món hoặc tự pha ly theo vị, kích thước và topping bạn thích.`;

export const metadata = {
  title: { absolute: title },
  description,
  alternates: origin ? { canonical: "/" } : undefined,
  openGraph: {
    title, description, siteName: "TocoTea", locale: "vi_VN", type: "website",
    url: new URL("/", shareOrigin).href,
    images: [shareImage],
  },
  twitter: {
    card: "summary_large_image",
    title, description,
    images: [{ url: shareImage.url, alt: shareImage.alt }],
  },
};

export default function Home() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "TocoTea",
    inLanguage: "vi",
    url: origin,
  };
  return (
    <>
      {origin && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(schema) }} />}
      <Storefront />
    </>
  );
}
