import type { Metadata } from "next";
import Link from "next/link";
import PageBanner from "@/components/ui/PageBanner";
import FaqAccordion from "@/components/home/FaqAccordion";
import { homeData } from "@/data/home";

export const metadata: Metadata = {
  title: "رویه‌های ارسال و شرایط خرید",
  description: "روش‌های ارسال، زمان تحویل، هزینه ارسال و شرایط تعویض کالا در ELORA GALLERY",
};

export default function ShippingPage() {
  return (
    <>
      <PageBanner
        title="رویه‌های ارسال کالا"
        description="هر آنچه پیش از ثبت سفارش درباره ارسال، پرداخت و تعویض باید بدانید"
        crumbs={[
          { label: "صفحه اصلی", href: "/" },
          { label: "راهنمای خریداران" },
          { label: "رویه‌های ارسال کالا" },
        ]}
      />

      <section className="st-section">
        <div className="st-container st-article-container">
          <div className="st-prose">
            <p>
              سفارش‌های ثبت‌شده در ELORA GALLERY پس از تأیید موجودی و هماهنگی سایز و رنگ، طی همان روز کاری بسته‌بندی و
              برای ارسال تحویل شرکت حمل‌ونقل می‌شوند.
            </p>
            <h2>روش‌های ارسال</h2>
            <ul>
              <li>پست پیشتاز برای اکثر شهرهای کشور</li>
              <li>تیپاکس برای ارسال سریع‌تر و تحویل درب منزل</li>
              <li>تحویل حضوری در فروشگاه گرگان، پاساژ تندیس، طبقه منفی یک</li>
            </ul>
            <h2>زمان تحویل</h2>
            <p>
              زمان تحویل معمولاً بین ۲ تا ۴ روز کاری است. کد رهگیری مرسوله پس از تحویل به شرکت حمل‌ونقل برای شما
              ارسال می‌شود.
            </p>
            <h2>هزینه ارسال</h2>
            <p>
              هزینه ارسال بر اساس مقصد و وزن مرسوله محاسبه می‌شود. برای سفارش‌های بالای ۵,۰۰۰,۰۰۰ تومان ارسال رایگان
              است.
            </p>
            <h2>پرداخت</h2>
            <p>
              پرداخت آنلاین از طریق کلیه کارت‌های عضو شتاب (درگاه‌های زیبال و به‌پرداخت ملت) و همچنین پرداخت اعتباری و
              اقساطی از طریق اسنپ‌پی، ترب‌پی و قسطیک فعال است.
            </p>
            <h2>تعویض سایز و بازگشت کالا</h2>
            <p>
              در صورت مغایرت سایز یا وجود ایراد احتمالی، طبق قوانین فروشگاه و در صورتی که لباس استفاده نشده و دارای تگ
              و بسته‌بندی اولیه باشد، امکان هماهنگی برای تعویض فراهم است.
            </p>
          </div>

          <div className="st-faq-container st-mt-24">
            <h2 className="st-sec-title">سوالات متداول ارسال</h2>
            <FaqAccordion items={[...homeData.faq]} />
          </div>

          <div className="st-article-cta">
            <div>
              <h3>سوال دیگری دارید؟</h3>
              <p>کارشناسان ELORA GALLERY برای مشاوره سایز و پیگیری سفارش در دسترس شما هستند.</p>
            </div>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              <Link href="/contact" className="st-btn st-btn-primary">
                تماس با ما
              </Link>
              <a
                href="https://wa.me/989120395715"
                target="_blank"
                rel="noopener noreferrer"
                className="st-btn st-btn-outline"
              >
                واتساپ
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
