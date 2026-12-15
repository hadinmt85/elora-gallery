import type { Metadata } from "next";
import Link from "next/link";
import PageBanner from "@/components/ui/PageBanner";
import FaqAccordion from "@/components/home/FaqAccordion";
import { homeData } from "@/data/home";

export const metadata: Metadata = {
  title: "سوالات متداول",
  description: "پاسخ سوالات پرتکرار درباره خرید، ارسال، سایزبندی و پرداخت در ELORA GALLERY",
};

export default function FaqPage() {
  return (
    <>
      <PageBanner
        title="سوالات متداول"
        description="پاسخ سوالات پرتکرار درباره خرید، ارسال، سایزبندی و پرداخت"
        crumbs={[{ label: "صفحه اصلی", href: "/" }, { label: "سوالات متداول" }]}
      />

      <section className="st-section">
        <div className="st-container st-faq-container">
          <FaqAccordion items={[...homeData.faq]} />

          <div className="st-article-cta">
            <div>
              <h3>پاسخ سوال خود را پیدا نکردید؟</h3>
              <p>کارشناسان ELORA GALLERY همه‌روزه از ساعت ۱۰:۰۰ تا ۲۱:۳۰ پاسخ‌گوی شما هستند.</p>
            </div>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              <Link href="/contact" className="st-btn st-btn-primary">
                تماس با ما
              </Link>
              <Link href="/shipping" className="st-btn st-btn-outline">
                رویه‌های ارسال
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
