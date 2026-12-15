import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageBanner from "@/components/ui/PageBanner";
import ShopClient from "@/components/shop/ShopClient";
import { homeCategories } from "@/data/categories";
import { allProducts, cardOf } from "@/lib/catalog";
import { normalizeSlug } from "@/lib/hooks";

export function generateStaticParams() {
  return homeCategories.map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const decoded = normalizeSlug(slug);
  const category = homeCategories.find((item) => item.slug === decoded);
  return {
    title: category ? `${category.name} | فروشگاه ELORA GALLERY` : "دسته‌بندی محصولات",
    description: category ? `خرید ${category.name} زنانه از ELORA GALLERY` : undefined,
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const decoded = normalizeSlug(slug);
  const category = homeCategories.find((item) => item.slug === decoded);
  const exists = allProducts.some((product) => product.categorySlugs?.includes(decoded));

  if (!category && !exists) notFound();

  const title = category?.name ?? decoded;
  const count = allProducts.filter((product) => product.categorySlugs?.includes(decoded)).length;

  return (
    <>
      <PageBanner
        title={title}
        description={`${count} مدل ${title} در فروشگاه ELORA GALLERY`}
        crumbs={[
          { label: "صفحه اصلی", href: "/" },
          { label: "فروشگاه ELORA GALLERY", href: "/shop" },
          { label: title },
        ]}
      />

      <section className="st-section st-shop-section">
        <div className="st-container">
          <ShopClient
            key={`category-${title}`}
            products={allProducts.map((product) => cardOf(product))}
            categories={homeCategories.map((item) => ({
              slug: item.slug,
              name: item.name,
              count: item.countNumber,
            }))}
            initial={{ category: title }}
          />
        </div>
      </section>
    </>
  );
}
