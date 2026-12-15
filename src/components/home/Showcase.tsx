"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import ProductCard, { type CardProduct } from "@/components/product/ProductCard";
import { homeData } from "@/data/home";

type ShowcaseProduct = CardProduct & { sales: number; order: number };

const modes = [
  { key: "all", label: "همه محصولات" },
  { key: "bestseller", label: "پرفروش‌ترین" },
  { key: "sale", label: "تخفیف‌دار" },
  { key: "cheapest", label: "ارزان‌ترین" },
  { key: "expensive", label: "گران‌ترین" },
];

export default function Showcase({
  products,
  saleProducts = [],
}: {
  products: ShowcaseProduct[];
  saleProducts?: ShowcaseProduct[];
}) {
  const [mode, setMode] = useState("all");

  const visibleProducts = useMemo(() => {
    const source = mode === "sale" && saleProducts.length ? saleProducts : products;
    const list = [...source];
    if (mode === "bestseller") list.sort((a, b) => b.sales - a.sales);
    else if (mode === "cheapest") list.sort((a, b) => a.price - b.price);
    else if (mode === "expensive") list.sort((a, b) => b.price - a.price);
    else if (mode === "sale") list.sort((a, b) => Number(b.onSale) - Number(a.onSale));
    else list.sort((a, b) => a.order - b.order);

    return list.slice(0, 8);
  }, [products, saleProducts, mode]);

  return (
    <>
      <div className="st-sec-head st-showcase-head">
        <div>
          <span className="st-kicker">{homeData.heads.showcase.kicker}</span>
          <h2 className="st-sec-title">{homeData.heads.showcase.title}</h2>
        </div>

        <div className="st-filter-tabs" role="tablist" aria-label="مرتب‌سازی محصولات">
          {modes.map((item) => (
            <button
              key={item.key}
              type="button"
              className={`st-filter-btn${mode === item.key ? " is-active" : ""}`}
              onClick={() => setMode(item.key)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="st-showcase-grid">
        {visibleProducts.map((product) => (
          <ProductCard key={product.id} product={product} className="st-showcase-card" />
        ))}
      </div>

      <div className="st-showcase-more">
        <Link href="/shop" className="st-btn st-btn-outline">
          مشاهده بیشتر در فروشگاه <span className="st-arrow-glyph">←</span>
        </Link>
      </div>
    </>
  );
}
