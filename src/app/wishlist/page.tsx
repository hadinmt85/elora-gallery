import type { Metadata } from "next";
import PageBanner from "@/components/ui/PageBanner";
import WishlistClient from "@/components/account/WishlistClient";
import { allProducts, cardOf } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "علاقه‌مندی‌ها",
  description: "محصولات ذخیره‌شده شما در ELORA GALLERY",
};

export default function WishlistPage() {
  return (
    <>
      <PageBanner
        title="علاقه‌مندی‌های من"
        description="استایل‌هایی که برای بررسی بعدی ذخیره کرده‌اید"
        crumbs={[{ label: "صفحه اصلی", href: "/" }, { label: "علاقه‌مندی‌ها" }]}
      />
      <WishlistClient products={allProducts.map((product) => cardOf(product, true))} />
    </>
  );
}
