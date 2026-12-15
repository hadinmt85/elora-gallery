import type { MetadataRoute } from "next";
import { allProducts } from "@/lib/catalog";
import { posts } from "@/data/posts";
import { homeCategories } from "@/data/categories";

const base = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticPages = [
    "",
    "/shop",
    "/about",
    "/contact",
    "/blog",
    "/faq",
    "/shipping",
    "/terms",
    "/privacy",
    "/track-order",
  ].map((path) => ({
    url: `${base}${path}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.7,
  }));

  const categories = homeCategories.map((category) => ({
    url: `${base}/category/${encodeURIComponent(category.slug)}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const products = allProducts.map((product) => ({
    url: `${base}/product/${encodeURIComponent(product.slug)}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.6,
  }));

  const articles = posts.map((post) => ({
    url: `${base}/blog/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticPages, ...categories, ...products, ...articles];
}
