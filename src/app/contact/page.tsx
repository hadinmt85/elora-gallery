import type { Metadata } from "next";
import PageBanner from "@/components/ui/PageBanner";
import ContactForm from "@/components/contact/ContactForm";

export const metadata: Metadata = {
  title: "تماس با فروشگاه پوشاک زنانه ELORA GALLERY",
  description: "پاسخ‌گوی سوالات شما درباره انتخاب سایز، پیگیری سفارش و خرید حضوری هستیم",
};

export default function ContactPage() {
  return (
    <>
      <PageBanner
        title="تماس با فروشگاه پوشاک زنانه ELORA GALLERY"
        description="پاسخ‌گوی سوالات شما درباره انتخاب سایز، پیگیری سفارش و خرید حضوری هستیم"
        crumbs={[{ label: "صفحه اصلی", href: "/" }, { label: "تماس با ما" }]}
      />

      <section className="st-section">
        <div className="st-container st-contact-grid">
          <div className="st-contact-info-card">
            <span className="st-kicker">راه‌های ارتباطی مستقیم</span>
            <h2>اطلاعات تماس و شعبه حضوری</h2>
            <div className="st-contact-items">
              <div className="st-c-item">
                <strong>مدیریت مجموعه:</strong>
                <span>سهیلا تربتی نژاد</span>
              </div>
              <div className="st-c-item">
                <strong>شماره تماس و پشتیبانی:</strong>
                <a href="tel:09120395715" dir="ltr">
                  09120395715 / 01732521638
                </a>
              </div>
              <div className="st-c-item">
                <strong>آدرس فروشگاه حضوری:</strong>
                <span>گرگان، پاساژ تندیس، طبقه منفی یک (فروشگاه حضوری ELORA GALLERY)</span>
              </div>
              <div className="st-c-item">
                <strong>ساعات کاری:</strong>
                <span>همه‌روزه از ساعت ۱۰:۰۰ تا ۲۱:۳۰</span>
              </div>
            </div>
            <div className="st-contact-socials">
              <a
                href="https://wa.me/989120395715"
                target="_blank"
                rel="noopener noreferrer"
                className="st-btn st-btn-primary"
              >
                گفتگو در واتساپ
              </a>
              <a
                href="https://www.instagram.com/setigallery.ir/"
                target="_blank"
                rel="noopener noreferrer"
                className="st-btn st-btn-outline"
              >
                اینستاگرام ELORA GALLERY
              </a>
            </div>
            <div className="st-map-card">
              <span>
                فروشگاه حضوری ELORA GALLERY
                <br />
                گرگان، پاساژ تندیس، طبقه منفی یک
              </span>
            </div>
          </div>

          <div className="st-contact-form-card">
            <span className="st-kicker">ارسال پیام آنلاین</span>
            <h2>فرم ارتباط با پشتیبانی</h2>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
