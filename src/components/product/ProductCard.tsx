import Link from "next/link";
import { formatPrice } from "@/lib/format";
import { productHref } from "@/lib/hooks";

export type CardProduct = {
  id: number;
  slug: string;
  name: string;
  category: string;
  categoryNames?: string[];
  categorySlugs?: string[];
  image: string;
  price: number;
  regularPrice: number;
  onSale: boolean;
  meta?: string;
  badge?: string;
  sales?: number;
  inStock?: boolean;
};

export default function ProductCard({
  product,
  className = "",
  badge,
  showMeta = false,
}: {
  product: CardProduct;
  className?: string;
  badge?: string;
  showMeta?: boolean;
}) {
  return (
    <Link href={productHref(product.slug)} className={`st-prod-card ${className}`.trim()}>
      <div className="st-prod-media">
        {badge ? <span className="st-prod-badge">{badge}</span> : null}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={product.image} alt={product.name} loading="lazy" decoding="async" />
      </div>
      <div className="st-prod-body">
        <span className="st-prod-cat">{product.category}</span>
        <h3 className="st-prod-title">{product.name}</h3>
        {showMeta && product.meta ? (
          <p className="st-prod-meta st-hide-mobile">{product.meta}</p>
        ) : null}
        <div className="st-prod-foot">
          <div className="st-prod-price">
            {product.onSale && product.regularPrice > product.price ? (
              <>
                <del>{formatPrice(product.regularPrice)}</del>
                <ins>{formatPrice(product.price)}</ins>
              </>
            ) : (
              formatPrice(product.price)
            )}
          </div>
          <span className="st-prod-go" aria-hidden="true">
            ←
          </span>
        </div>
      </div>
    </Link>
  );
}
