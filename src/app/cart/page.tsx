import type { Metadata } from "next";
import PageBanner from "@/components/ui/PageBanner";
import CartClient from "@/components/cart/CartClient";

export const metadata: Metadata = {
  title: "سبد خرید",
  description: "سبد خرید فروشگاه پوشاک زنانه ELORA GALLERY",
};

export default function CartPage() {
  return (
    <>
      <PageBanner
        title="سبد خرید"
        description="اقلام انتخابی خود را بررسی و سفارش را نهایی کنید"
        crumbs={[{ label: "صفحه اصلی", href: "/" }, { label: "سبد خرید" }]}
      />
      <CartClient />
    </>
  );
}
