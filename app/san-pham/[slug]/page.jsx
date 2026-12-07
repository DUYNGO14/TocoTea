import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { productPath } from "../../catalog";
import { findProduct, products } from "../../product-catalog";
import { getSiteOrigin, serializeJsonLd } from "../../../lib/seo.mjs";
import "./product.css";

const formatPrice = new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" });

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const product = findProduct((await params).slug);
  if (!product) notFound();

  const origin = getSiteOrigin();
  const title = `${product.name} | TocoTea`;
  const path = productPath(product);
  const { description } = product;
  const image = { url: product.image.src, alt: product.name, width: product.image.width, height: product.image.height };
  return {
    title: product.name,
    description,
    alternates: origin ? { canonical: path } : undefined,
    openGraph: {
      title, description, type: "website", siteName: "TocoTea", locale: "vi_VN",
      ...(origin && { url: path, images: [image] }),
    },
    twitter: {
      card: "summary",
      title, description,
      ...(origin && { images: [{ url: image.url, alt: image.alt }] }),
    },
  };
}

export default async function ProductPage({ params }) {
  const product = findProduct((await params).slug);
  if (!product) notFound();

  const origin = getSiteOrigin();
  const path = productPath(product);
  const productUrl = origin ? new URL(path, origin).href : path;
  const imageUrl = origin ? new URL(product.image.src, origin).href : product.image.src;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Product",
        "@id": `${productUrl}#product`,
        name: product.name,
        image: [imageUrl],
        description: product.description,
        brand: { "@type": "Brand", name: "TocoTea" },
        category: product.category,
        url: productUrl,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Trang chủ", item: origin ? `${origin}/` : "/" },
          { "@type": "ListItem", position: 2, name: product.name, item: productUrl },
        ],
      },
    ],
  };
  const related = products.filter((item) => item.group === product.group && item.id !== product.id).slice(0, 3);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(schema) }} />
      <header className="product-header shell">
        <Link href="/" className="brand" aria-label="TocoTea, trang chủ">Toco<span>Tea</span><i aria-hidden="true">✦</i></Link>
        <Link href="/#menu">Thực đơn</Link>
      </header>
      <main className="product-page shell">
        <nav className="product-trail" aria-label="Đường dẫn">
          <Link href="/">Trang chủ</Link><span aria-hidden="true">/</span><span aria-current="page">{product.name}</span>
        </nav>
        <article className="product-detail">
          <div className="product-photo" style={{ "--product-color": product.color }}>
            <Image src={product.image} className="product-cup cup" data-drink={product.id} data-cutout={product.group !== "milk"}
              alt={product.name} preload sizes="(max-width: 700px) 90vw, 510px" />
          </div>
          <div className="product-copy">
            <p className="product-category">{product.category}</p>
            <h1>{product.name}</h1>
            <p className="product-description">{product.description}</p>
            <p className="product-price"><span>Giá minh họa</span> <strong>{formatPrice.format(product.price)}</strong></p>
            <Link className="button yellow" href={`/#mon-${product.id}`}>Xem món trong thực đơn</Link>
          </div>
        </article>
        <section className="product-related" aria-labelledby="related-title">
          <h2 id="related-title">Cùng nhóm {product.category.toLocaleLowerCase("vi")}</h2>
          <ul>
            {related.map((item) => <li key={item.id}><Link href={productPath(item)}>{item.name}</Link></li>)}
          </ul>
        </section>
      </main>
    </>
  );
}
