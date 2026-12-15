import type { Metadata } from "next";
import PageBanner from "@/components/ui/PageBanner";
import BlogListClient from "@/components/blog/BlogListClient";
import { posts } from "@/data/posts";

export const metadata: Metadata = {
  title: "مجله مد، استایل و راهنمای خرید پوشاک زنانه",
  description: "جدیدترین نکات ست کردن لباس، ترندهای روز و راهنمای نگهداری از پارچه‌های ظریف",
};

export default function BlogPage() {
  return (
    <>
      <PageBanner
        title="مجله مد، استایل و راهنمای خرید پوشاک زنانه"
        description="جدیدترین نکات ست کردن لباس، ترندهای روز و راهنمای نگهداری از پارچه‌های ظریف"
        crumbs={[
          { label: "صفحه اصلی", href: "/" },
          { label: "مجله مد و استایل ELORA GALLERY" },
        ]}
      />

      <section className="st-section">
        <div className="st-container">
          <BlogListClient posts={posts} />
        </div>
      </section>
    </>
  );
}
