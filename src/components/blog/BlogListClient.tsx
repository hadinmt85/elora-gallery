"use client";

import { useState } from "react";
import BlogCard, { type BlogCardData } from "@/components/blog/BlogCard";

export default function BlogListClient({ posts }: { posts: (BlogCardData & { categories: string[] })[] }) {
  const categories = Array.from(new Set(posts.flatMap((post) => post.categories))).filter(Boolean);
  const [active, setActive] = useState("همه مقالات");

  const visible =
    active === "همه مقالات" ? posts : posts.filter((post) => post.categories.includes(active));

  return (
    <>
      <div className="st-posts-toolbar">
        <button
          type="button"
          className={`st-filter-btn${active === "همه مقالات" ? " is-active" : ""}`}
          onClick={() => setActive("همه مقالات")}
        >
          همه مقالات
        </button>
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            className={`st-filter-btn${active === category ? " is-active" : ""}`}
            onClick={() => setActive(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="st-blog-grid st-blog-grid-all">
        {visible.map((post) => (
          <BlogCard key={post.slug} post={post} heading="h2" />
        ))}
      </div>
    </>
  );
}
