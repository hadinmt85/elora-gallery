import { products, type Product } from "@/data/products";
import { stripHtml, truncate } from "./format";
import type { CardProduct } from "@/components/product/ProductCard";

const bySlug = new Map<string, Product>();
for (const product of products) {
  bySlug.set(product.slug, product);
  bySlug.set(encodeURIComponent(product.slug), product);
}

export function findProduct(slug: string): Product | undefined {
  return bySlug.get(slug) ?? bySlug.get(decodeURIComponent(slug));
}

export function cardOf(product: Product, withMeta = false): CardProduct {
  return {
    id: product.id,
    slug: product.slug,
    name: product.name,
    category: product.category,
    categoryNames: product.categoryNames,
    categorySlugs: product.categorySlugs,
    image: product.image,
    price: product.price,
    regularPrice: product.regularPrice,
    onSale: product.onSale,
    sales: product.sales,
    inStock: product.inStock,
    meta: withMeta ? truncate(stripHtml(product.shortHtml), 42) : undefined,
  };
}

export function cardsBySlugs(slugs: readonly string[], withMeta = false): CardProduct[] {
  return slugs
    .map((slug) => findProduct(slug))
    .filter((product): product is Product => Boolean(product))
    .map((product) => cardOf(product, withMeta));
}

export function relatedProducts(product: Product, limit = 8): Product[] {
  const sameCategory = products.filter(
    (item) => item.id !== product.id && item.categorySlug === product.categorySlug,
  );
  const fallback = products.filter((item) => item.id !== product.id);
  return [...sameCategory, ...fallback].slice(0, limit);
}

export const allProducts = products;
