import Link from "next/link";
import HeroSlider from "@/components/home/HeroSlider";
import TrackControls from "@/components/home/TrackControls";
import Lookbook, { type LookbookItem } from "@/components/home/Lookbook";
import Showcase from "@/components/home/Showcase";
import FaqAccordion from "@/components/home/FaqAccordion";
import ProductCard from "@/components/product/ProductCard";
import type { CardProduct } from "@/components/product/ProductCard";
import BlogCard from "@/components/blog/BlogCard";
import { homeData } from "@/data/home";
import { homeCategories } from "@/data/categories";
import { posts } from "@/data/posts";
import { cardOf, cardsBySlugs, findProduct, allProducts } from "@/lib/catalog";
import { categoryHref } from "@/lib/hooks";

const trustTitles: [string, string][] = [
  ["ضمانت", "اصالت و کیفیت"],
  ["ارسال", "سریع سراسری"],
  ["پرداخت", "امن و اعتباری"],
  ["امکان", "خرید حضوری"],
];

const trustIcons = [
  "st-ico-trust-shield",
  "st-ico-trust-truck",
  "st-ico-trust-card",
  "st-ico-trust-store",
];

export default function HomePage() {
  const sale = cardsBySlugs(homeData.saleSlugs, true);
  const best = cardsBySlugs(homeData.bestSlugs, true);

  const showcase: (CardProduct & { sales: number; order: number })[] = [];
  homeData.showcaseSlugs.forEach((slug, order) => {
    const product = findProduct(slug);
    if (product) showcase.push({ ...cardOf(product), sales: product.sales, order });
  });

  const saleShowcase: (CardProduct & { sales: number; order: number })[] = [];
  allProducts
    .filter((product) => product.onSale)
    .slice(0, 8)
    .forEach((product, order) => {
      saleShowcase.push({ ...cardOf(product), sales: product.sales, order });
    });

  const lookbook: LookbookItem[] = homeData.lookbook.map((item) => {
    const product = findProduct(item.slug);
    return {
      slug: item.slug,
      code: item.code,
      title: item.title,
      image: item.image,
      price: product?.price ?? 0,
      oldPrice: product?.onSale ? product.regularPrice : undefined,
    };
  });

  const homePosts = homeData.blogSlugs
    .map((slug) => posts.find((post) => post.slug === slug))
    .filter((post): post is (typeof posts)[number] => Boolean(post));

  const marquee = [...homeData.brands];

  return (
    <>
      <HeroSlider />

      {/* 2. Categories */}
      <section className="st-section" id="elora-categories">
        <div className="st-container">
          <div className="st-sec-head">
            <div>
              <span className="st-kicker">{homeData.heads.cat.kicker}</span>
              <h2 className="st-sec-title">{homeData.heads.cat.title}</h2>
            </div>
            <TrackControls targetId="st-cat-track" allHref="/shop" allLabel="همه دسته‌ها" />
          </div>

          <div className="st-h-track st-cat-track" id="st-cat-track">
            {homeCategories.map((category) => (
              <Link key={category.slug} href={categoryHref(category.slug)} className="st-cat-card">
                <div className="st-cat-media">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={category.image} alt={category.name} loading="lazy" decoding="async" />
                </div>
                <h3 className="st-cat-name">{category.name}</h3>
                <span className="st-cat-count">{category.count}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Sale */}
      <section className="st-section st-section-tinted" id="elora-sale">
        <div className="st-container">
          <div className="st-sec-head">
            <div>
              <span className="st-kicker">{homeData.heads.sale.kicker}</span>
              <h2 className="st-sec-title">{homeData.heads.sale.title}</h2>
            </div>
            <TrackControls targetId="st-sale-track" allHref="/shop?sale=1" allLabel="مشاهده همه" />
          </div>

          <div className="st-h-track st-prod-track" id="st-sale-track">
            {sale.map((product) => (
              <ProductCard key={product.id} product={product} badge="پیشنهاد ویژه" showMeta />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Lookbook */}
      <section className="st-section st-lookbook-section" id="elora-lookbook">
        <div className="st-container">
          <div className="st-sec-head st-center-head">
            <span className="st-kicker">استایل‌های منتخب ۳۶۰ درجه</span>
            <h2 className="st-sec-title">ویترین استایل سه‌بعدی ELORA GALLERY</h2>
            <p className="st-sec-desc">
              روی هر استایل کلیک کنید یا اجازه دهید ویترین به‌صورت خودکار بچرخد تا جزئیات و قیمت هر ست را ببینید
            </p>
          </div>

          <Lookbook items={lookbook} />
        </div>
      </section>

      {/* 5. Bestsellers */}
      <section className="st-section st-section-tinted" id="elora-bestsellers">
        <div className="st-container">
          <div className="st-sec-head">
            <div>
              <span className="st-kicker">{homeData.heads.best.kicker}</span>
              <h2 className="st-sec-title">{homeData.heads.best.title}</h2>
            </div>
            <TrackControls targetId="st-best-track" allHref="/shop?sort=popularity" allLabel="مشاهده پرفروش‌ها" />
          </div>

          <div className="st-h-track st-prod-track" id="st-best-track">
            {best.map((product) => (
              <ProductCard key={product.id} product={product} badge="پرفروش" showMeta />
            ))}
          </div>
        </div>
      </section>

      {/* 6. Showcase */}
      <section className="st-section" id="elora-showcase">
        <div className="st-container">
          <Showcase products={showcase} saleProducts={saleShowcase} />
        </div>
      </section>

      {/* 7. Trust */}
      <section className="st-section st-trust-section">
        <div className="st-container">
          <div className="st-trust-box">
            {homeData.trust.map((item, index) => (
              <div className="st-trust-item" key={item.title}>
                <div className="st-trust-icon" aria-hidden="true">
                  <span className={trustIcons[index] || trustIcons[0]} />
                </div>
                <div className="st-trust-texts">
                  <h3>
                    {trustTitles[index]?.[0] ?? item.title} <span>{trustTitles[index]?.[1] ?? ""}</span>
                  </h3>
                  <p>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. About */}
      <section className="st-section st-section-tinted" id="elora-about">
        <div className="st-container st-about-grid">
          <div className="st-about-media">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={homeData.about.image} alt="درباره ELORA GALLERY" loading="lazy" />
          </div>
          <div className="st-about-content">
            <span className="st-kicker">{homeData.heads.about.kicker}</span>
            <h2 className="st-sec-title">{homeData.heads.about.title}</h2>
            {homeData.about.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
            <div className="st-about-actions">
              <Link href="/about" className="st-btn st-btn-primary">
                درباره ELORA GALLERY <span className="st-arrow-glyph">←</span>
              </Link>
              <a
                href="https://www.instagram.com/setigallery.ir/"
                target="_blank"
                rel="noopener noreferrer"
                className="st-btn st-btn-outline"
              >
                صفحه اینستاگرام
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Reviews */}
      <section className="st-section" id="elora-reviews">
        <div className="st-container">
          <div className="st-sec-head">
            <div>
              <span className="st-kicker">{homeData.heads.reviews.kicker}</span>
              <h2 className="st-sec-title">{homeData.heads.reviews.title}</h2>
            </div>
            <TrackControls targetId="st-reviews-track" />
          </div>

          <div className="st-h-track st-reviews-track" id="st-reviews-track">
            {homeData.reviews.map((review) => {
              const scoreMatch = review.stars.match(/^(★+)\s*([\d.]+)$/);
              return (
                <article className="st-review-card" key={review.name}>
                  <div className="st-review-head">
                    <div className="st-review-avatar" aria-hidden="true">
                      {review.name.charAt(0)}
                    </div>
                    <div>
                      <h3>{review.name}</h3>
                      <span>{review.role}</span>
                    </div>
                  </div>
                  <div className="st-review-stars">
                    <span>{scoreMatch?.[1] || "★★★★★"}</span>
                    <strong dir="ltr">{scoreMatch?.[2] || "5.0"}</strong>
                  </div>
                  <hr className="st-review-divider" />
                  {review.paragraphs.map((paragraph) => (
                    <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                  ))}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 10. Blog */}
      <section className="st-section st-section-tinted" id="elora-blog">
        <div className="st-container">
          <div className="st-sec-head">
            <div>
              <span className="st-kicker">{homeData.heads.blog.kicker}</span>
              <h2 className="st-sec-title">{homeData.heads.blog.title}</h2>
            </div>
            <Link href="/blog" className="st-btn st-btn-outline">
              مشاهده همه مقالات <span className="st-arrow-glyph">←</span>
            </Link>
          </div>

          <div className="st-blog-grid" id="st-blog-grid">
            {homePosts.map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        </div>
      </section>

      {/* 11. FAQ */}
      <section className="st-section" id="elora-faq">
        <div className="st-container">
          <div className="st-faq-container">
            <div className="st-sec-head">
              <div>
                <span className="st-kicker">{homeData.heads.faq.kicker}</span>
                <h2 className="st-sec-title">{homeData.heads.faq.title}</h2>
              </div>
            </div>
            <FaqAccordion items={[...homeData.faq]} />
          </div>
        </div>
      </section>

      {/* 12. Brands */}
      <section className="st-marquee-section" aria-label="برندهای منتخب">
        <div className="st-marquee-viewport" dir="ltr">
          <div className="st-marquee-track">
            {[0, 1].map((group) => (
              <div className="st-marquee-group" key={group} aria-hidden={group === 1}>
                {marquee.map((brand) => (
                  <span className="st-brand-pill" key={`${group}-${brand.strong}`}>
                    <strong>{brand.strong}</strong>
                    <span>{brand.span}</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

    </>
  );
}
