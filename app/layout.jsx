import "@fontsource-variable/bricolage-grotesque";
import "./globals.css";
import "./experience.css";
import "./cup-outlines.css";
import { getSiteOrigin } from "../lib/seo.mjs";

const origin = getSiteOrigin();

export const metadata = {
  metadataBase: origin ? new URL(origin) : undefined,
  title: { default: "TocoTea", template: "%s | TocoTea" },
  description: "Khám phá hương vị TocoTea, bản đồ nguyên liệu Việt và tự pha một ly trà theo gu của bạn.",
  robots: { index: Boolean(origin), follow: true, googleBot: { index: Boolean(origin), follow: true, "max-image-preview": "large" } },
};

export default function RootLayout({ children }) {
  return <html lang="vi" data-scroll-behavior="smooth"><body>{children}</body></html>;
}
