import "@fontsource-variable/bricolage-grotesque";
import "./globals.css";
import "./experience.css";
import "./cup-outlines.css";

export const metadata = {
  title: "TocoTea | Trà ngon, vị riêng",
  description: "Khám phá hương vị TocoTea, bản đồ nguyên liệu Việt và tự pha một ly trà theo gu của bạn.",
};

export default function RootLayout({ children }) {
  return <html lang="vi"><body>{children}</body></html>;
}
