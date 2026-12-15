import Link from "next/link";
import { postHref } from "@/lib/hooks";

export type BlogCardData = {
  slug: string;
  title: string;
  excerpt: string;
  cover: string;
  readingTime: number;
};

export default function BlogCard({
  post,
  heading = "h3",
}: {
  post: BlogCardData;
  heading?: "h2" | "h3";
}) {
  const Heading = heading;
  return (
    <Link href={postHref(post.slug)} className="st-blog-card">
      <div className="st-blog-media">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={post.cover} alt={post.title} loading="lazy" decoding="async" />
      </div>
      <div className="st-blog-body">
        <span className="st-blog-meta">Blog • {post.readingTime} دقیقه مطالعه</span>
        <Heading>{post.title}</Heading>
        <p>{post.excerpt.slice(0, 120)}</p>
        <span className="st-blog-more">مطالعه مقاله ←</span>
      </div>
    </Link>
  );
}
