import type { Metadata } from "next";
import Link from "next/link";
import PageBanner from "@/components/ui/PageBanner";
import { homeData } from "@/data/home";

export const metadata: Metadata = {
  title: "درباره ELORA GALLERY",
  description: "داستان شکل‌گیری، ارزش‌ها و تعهد ما به کیفیت در دنیای پوشاک زنانه",
};

const extraParagraph =
  "فروشگاه پوشاک زنانه ELORA عرضه‌کننده مجموعه‌ای از انواع برندهای معروف و معتبر به‌صورت فروش حضوری و آنلاین در خدمت شما عزیزان است. شما می‌توانید با مقایسه و بررسی کامل اطلاعات پوشاک موجود در سایت، محصول خود را انتخاب و به‌صورت آنلاین پرداخت کنید.";

const trustIcons = [
  "st-ico-trust-shield",
  "st-ico-trust-truck",
  "st-ico-trust-card",
  "st-ico-trust-store",
];

export default function AboutPage() {
  return (
    <>
      <PageBanner
        title="درباره ELORA GALLERY"
        description="داستان شکل‌گیری، ارزش‌ها و تعهد ما به کیفیت در دنیای پوشاک زنانه"
        crumbs={[{ label: "صفحه اصلی", href: "/" }, { label: "درباره ELORA GALLERY" }]}
      />

      <section className="st-section">
        <div className="st-container st-about-grid">
          <div className="st-about-media">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/about.webp" alt="درباره ELORA GALLERY" />
          </div>
          <div className="st-about-content">
            <span className="st-kicker">هویت و اصالت برند</span>
            <h2 className="st-sec-title">ELORA GALLERY — بهترین‌ها رو بپوش</h2>
            {homeData.about.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
            <p>{extraParagraph}</p>
            <div className="st-about-actions">
              <Link href="/shop" className="st-btn st-btn-primary">
                خرید از فروشگاه ELORA GALLERY <span className="st-arrow-glyph">←</span>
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

      <section className="st-section st-section-tinted">
        <div className="st-container">
          <div className="st-sec-head st-center-head">
            <span className="st-kicker">تعهد ما به شما</span>
            <h2 className="st-sec-title">چرا ELORA GALLERY؟</h2>
            <p className="st-sec-desc">
              کیفیت پارچه، اصالت کالا و مشاوره صادقانه پیش از خرید، پایه‌های تجربه‌ای است که در ELORA GALLERY می‌سازیم.
            </p>
          </div>
          <div className="st-about-values">
            {homeData.trust.map((item, index) => (
              <div className="st-value-card" key={item.title}>
                <span className={trustIcons[index] || trustIcons[0]} aria-hidden="true" />
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="st-section">
        <div className="st-container">
          <div className="st-sec-head">
            <div>
              <span className="st-kicker">فروشگاه حضوری و پشتیبانی</span>
              <h2 className="st-sec-title">همیشه در دسترس شما</h2>
            </div>
          </div>
          <div className="st-store-strip">
            <div className="st-store-card">
              <strong>آدرس فروشگاه حضوری</strong>
              <span>گرگان، پاساژ تندیس، طبقه منفی یک (فروشگاه حضوری ELORA GALLERY)</span>
            </div>
            <div className="st-store-card">
              <strong>شماره تماس و پشتیبانی</strong>
              <span dir="ltr">09120395715 / 01732521638</span>
            </div>
            <div className="st-store-card">
              <strong>ساعات کاری</strong>
              <span>همه‌روزه از ساعت ۱۰:۰۰ تا ۲۱:۳۰</span>
            </div>
          </div>
          <div style={{ marginTop: 24, display: "flex", gap: 10, flexWrap: "wrap" }}>
            <Link href="/contact" className="st-btn st-btn-primary">
              تماس با ما
            </Link>
            <a
              href="https://wa.me/989120395715"
              target="_blank"
              rel="noopener noreferrer"
              className="st-btn st-btn-outline"
            >
              گفتگو در واتساپ
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
