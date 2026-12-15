import type { Metadata } from "next";
import PageBanner from "@/components/ui/PageBanner";
import ShopClient from "@/components/shop/ShopClient";
import { homeCategories } from "@/data/categories";
import { allProducts, cardOf } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "فروشگاه ELORA GALLERY",
  description: "جدیدترین مدل‌های مانتو، پالتو، بافت، شومیز، بامبر و ست‌های مجلسی زنانه",
};

export const instant = false;

const single = (value: string | string[] | undefined) =>
  Array.isArray(value) ? value[0] ?? "" : value ?? "";

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;
  const sort = single(params.sort) || "date";

  return (
    <>
      <PageBanner
        title="فروشگاه ELORA GALLERY"
        description="جدیدترین مدل‌های مانتو، پالتو، بافت، شومیز، بامبر و ست‌های مجلسی زنانه"
        crumbs={[{ label: "صفحه اصلی", href: "/" }, { label: "فروشگاه ELORA GALLERY" }]}
      />

      <section className="st-section st-shop-section">
        <div className="st-container">
          <ShopClient
            key={`${single(params.q)}|${single(params.category)}|${single(params.sale)}|${single(params.inStock)}|${single(params.min)}|${single(params.max)}|${sort}|${single(params.page)}`}
            products={allProducts.map((product) => cardOf(product))}
            categories={homeCategories.map((category) => ({
              slug: category.slug,
              name: category.name,
              count: category.countNumber,
            }))}
            initial={{
              q: single(params.q),
              category: single(params.category),
              sale: single(params.sale) === "1",
              inStock: single(params.inStock) === "1",
              min: single(params.min),
              max: single(params.max),
              sort,
              page: Number(single(params.page)) || 1,
            }}
          />
        </div>
      </section>
    </>
  );
}
