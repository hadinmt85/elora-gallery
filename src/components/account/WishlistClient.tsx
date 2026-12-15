"use client";

import Link from "next/link";
import { useStore } from "@/components/store/StoreProvider";
import ProductCard, { type CardProduct } from "@/components/product/ProductCard";

export default function WishlistClient({ products }: { products: CardProduct[] }) {
  const { wishlist } = useStore();
  const items = products.filter((product) => wishlist.includes(product.id));

  if (!items.length) {
    return (
      <div className="st-container" style={{ padding: "24px 18px 64px" }}>
        <div className="st-empty-state">
          <h2>لیست علاقه‌مندی‌ها خالی است</h2>
          <p className="st-muted">با زدن قلب روی صفحه هر محصول، آن را برای بررسی بعدی ذخیره کنید.</p>
          <Link href="/shop" className="st-btn st-btn-primary">
            مشاهده محصولات <span className="st-arrow-glyph">←</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="st-container" style={{ padding: "12px 18px 64px" }}>
      <div className="st-wishlist-grid">
        {items.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
