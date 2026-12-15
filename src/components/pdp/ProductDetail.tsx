"use client";

import Link from "next/link";
import { useState } from "react";
import { useStore } from "@/components/store/StoreProvider";
import { categoryHref } from "@/lib/hooks";
import { formatPrice } from "@/lib/format";
import { contactInfo } from "@/lib/contact";

export type DetailProduct = {
  id: number;
  slug: string;
  name: string;
  category: string;
  categorySlug: string;
  price: number;
  regularPrice: number;
  onSale: boolean;
  image: string;
  gallery: string[];
  colors: string[];
  shortHtml: string;
  inStock: boolean;
};

export default function ProductDetail({ product }: { product: DetailProduct }) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const gallery = product.gallery.length ? product.gallery : [product.image];
  const [activeImage, setActiveImage] = useState(0);
  const [color, setColor] = useState(product.colors[0] || "");
  const [qty, setQty] = useState(1);

  const wished = isWishlisted(product.id);

  function add() {
    addToCart(
      {
        id: product.id,
        slug: product.slug,
        name: product.name,
        price: product.price,
        image: product.image,
        color: color || undefined,
      },
      qty,
    );
  }

  return (
    <div className="st-pdp-grid">
      <div>
        <div className="st-pdp-main-img">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={gallery[activeImage]} alt={product.name} />
        </div>
        {gallery.length > 1 ? (
          <div className="st-pdp-thumbs">
            {gallery.map((image, index) => (
              <button
                key={image}
                type="button"
                className={`st-pdp-thumb${index === activeImage ? " is-active" : ""}`}
                onClick={() => setActiveImage(index)}
                aria-label={`تصویر ${index + 1}`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={image} alt="" loading="lazy" />
              </button>
            ))}
          </div>
        ) : null}
      </div>

      <div>
        <span className="st-kicker">{product.category}</span>
        <h1 className="st-pdp-title">{product.name}</h1>

        <div className="st-pdp-price-box">
          <div className="st-pdp-price">
            {product.onSale && product.regularPrice > product.price ? (
              <>
                <del>{formatPrice(product.regularPrice)}</del>
                <ins>{formatPrice(product.price)}</ins>
              </>
            ) : (
              formatPrice(product.price)
            )}
          </div>
          <span className={`st-stock-pill ${product.inStock ? "in-stock" : "out-stock"}`}>
            {product.inStock ? "موجود در انبار" : "ناموجود"}
          </span>
        </div>

        <div className="st-pdp-short" dangerouslySetInnerHTML={{ __html: product.shortHtml }} />

        {product.colors.length > 0 ? (
          <div className="st-pdp-colors">
            <span className="st-pdp-colors-label">رنگ: {color}</span>
            <div className="st-pdp-color-list">
              {product.colors.map((item) => (
                <button
                  key={item}
                  type="button"
                  className={`st-pdp-color${item === color ? " is-active" : ""}`}
                  onClick={() => setColor(item)}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        ) : null}

        <div className="st-pdp-actions">
          <div className="st-qty" aria-label="تعداد">
            <button type="button" onClick={() => setQty((value) => Math.max(1, value - 1))} aria-label="کاهش تعداد">
              −
            </button>
            <span>{qty}</span>
            <button type="button" onClick={() => setQty((value) => value + 1)} aria-label="افزایش تعداد">
              +
            </button>
          </div>
          <button
            type="button"
            className="st-btn st-btn-primary st-pdp-add"
            onClick={add}
            disabled={!product.inStock}
          >
            افزودن به سبد خرید
          </button>
          <button
            type="button"
            className={`st-wish-btn${wished ? " is-active" : ""}`}
            onClick={() => toggleWishlist(product.id)}
          >
            <span aria-hidden="true">{wished ? "♥" : "♡"}</span>
            {wished ? "در علاقه‌مندی‌ها" : "افزودن به علاقه‌مندی"}
          </button>
        </div>

        <div className="st-pdp-meta-list">
          <span>
            دسته‌بندی: <Link href={categoryHref(product.categorySlug)}>{product.category}</Link>
          </span>
          <span>کد محصول: ST-{product.id}</span>
          <span>
            مشاوره انتخاب سایز پیش از خرید از طریق تلفن پشتیبانی:{" "}
            <span dir="ltr">{contactInfo.phone}</span>
          </span>
          <span className="st-static-link">مشاوره سایز در واتساپ</span>
        </div>
      </div>
    </div>
  );
}
