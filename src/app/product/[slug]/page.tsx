import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProductDetail from "@/components/pdp/ProductDetail";
import ProductCard from "@/components/product/ProductCard";
import TrackControls from "@/components/home/TrackControls";
import { allProducts, cardOf, findProduct, relatedProducts } from "@/lib/catalog";
import { categoryHref } from "@/lib/hooks";
import { stripHtml } from "@/lib/format";

export function generateStaticParams() {
  return allProducts.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = findProduct(slug);
  if (!product) return { title: "محصول یافت نشد" };
  const description = stripHtml(product.shortHtml).slice(0, 160);
  return {
    title: product.name,
    description,
    openGraph: {
      title: product.name,
      description,
      images: [product.image],
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = findProduct(slug);
  if (!product) notFound();

  const related = relatedProducts(product, 8);
  const colors = product.attributes.find((attribute) => attribute.name === "رنگ")?.terms.map((term) => term.name) ?? [];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    image: product.gallery,
    description: stripHtml(product.descriptionHtml).slice(0, 400),
    offers: {
      "@type": "Offer",
      priceCurrency: "IRR",
      price: product.price * 10,
      availability: product.inStock ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
    },
  };

  return (
    <>
      <section className="st-section" style={{ paddingTop: 8, paddingBottom: 28 }}>
        <div className="st-container">
          <nav className="st-breadcrumb st-pdp-crumb" aria-label="مسیر صفحه">
            <Link href="/">صفحه اصلی</Link>
            <span>/</span>
            <Link href="/shop">فروشگاه</Link>
            <span>/</span>
            <Link href={categoryHref(product.categorySlug)}>{product.category}</Link>
            <span>/</span>
            <span>{product.name}</span>
          </nav>

          <ProductDetail
            product={{
              id: product.id,
              slug: product.slug,
              name: product.name,
              category: product.category,
              categorySlug: product.categorySlug,
              price: product.price,
              regularPrice: product.regularPrice,
              onSale: product.onSale,
              image: product.image,
              gallery: product.gallery,
              colors,
              shortHtml: product.shortHtml,
              inStock: product.inStock,
            }}
          />
        </div>
      </section>

      <section className="st-section" style={{ paddingTop: 0 }}>
        <div className="st-container">
          <div className="st-pdp-details-card">
            <h2>توضیحات محصول</h2>
            <div
              className="st-prose"
              dangerouslySetInnerHTML={{ __html: product.descriptionHtml }}
            />
          </div>
        </div>
      </section>

      <section className="st-section st-section-tinted st-pdp-related">
        <div className="st-container">
          <div className="st-sec-head st-related-head">
            <div>
              <span className="st-kicker">پیشنهاد ELORA GALLERY</span>
              <h2 className="st-sec-title">محصولات مشابه</h2>
            </div>
            <TrackControls targetId="st-related-track" allHref="/shop" allLabel="مشاهده همه" />
          </div>
          <div className="st-h-track st-prod-track" id="st-related-track">
            {related.map((item) => (
              <ProductCard key={item.id} product={cardOf(item)} />
            ))}
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
