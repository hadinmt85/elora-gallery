import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import BlogCard from "@/components/blog/BlogCard";
import { posts } from "@/data/posts";
import { stripHtml } from "@/lib/format";

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((item) => item.slug === slug);
  if (!post) return { title: "مقاله یافت نشد" };
  return {
    title: post.title,
    description: post.excerpt.slice(0, 160),
    openGraph: { title: post.title, description: post.excerpt.slice(0, 160), images: [post.cover] },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = posts.find((item) => item.slug === slug);
  if (!post) notFound();

  const related = posts.filter((item) => item.slug !== post.slug).slice(0, 3);
  const date = new Date(post.date).toLocaleDateString("fa-IR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <article className="st-article-wrap">
      <div className="st-container st-article-container">
        <nav className="st-breadcrumb" aria-label="مسیر صفحه">
          <Link href="/">صفحه اصلی</Link>
          <span>/</span>
          <Link href="/blog">مجله استایل</Link>
          <span>/</span>
          <span>{post.title}</span>
        </nav>

        <header className="st-article-header">
          <h1>{post.title}</h1>
          <div className="st-article-meta">
            <span>{date}</span>
            <span>•</span>
            <span>{post.readingTime} دقیقه مطالعه</span>
            <span>•</span>
            <span>{post.categories[0] || "مجله استایل"}</span>
          </div>
        </header>

        <div className="st-article-cover">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={post.cover} alt={post.title} />
        </div>

        <div className="st-prose" dangerouslySetInnerHTML={{ __html: post.contentHtml }} />

        <div className="st-article-cta">
          <div>
            <h3>این استایل را از ELORA GALLERY بخرید</h3>
            <p>{stripHtml(post.excerpt).slice(0, 90)}</p>
          </div>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <Link href="/shop" className="st-btn st-btn-primary">
              مشاهده فروشگاه
            </Link>
            <a
              href="https://wa.me/989120395715"
              target="_blank"
              rel="noopener noreferrer"
              className="st-btn st-btn-outline"
            >
              مشاوره سایز
            </a>
          </div>
        </div>
      </div>

      <div className="st-section st-section-tinted" style={{ marginTop: 40 }}>
        <div className="st-container">
          <div className="st-sec-head">
            <div>
              <span className="st-kicker">ادامه مطالعه</span>
              <h2 className="st-sec-title">مقالات مرتبط مجله ELORA</h2>
            </div>
            <Link href="/blog" className="st-btn st-btn-outline">
              همه مقالات <span className="st-arrow-glyph">←</span>
            </Link>
          </div>
          <div className="st-blog-grid">
            {related.map((item) => (
              <BlogCard key={item.slug} post={item} />
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
