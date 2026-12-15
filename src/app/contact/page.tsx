import type { Metadata } from "next";
import PageBanner from "@/components/ui/PageBanner";
import ContactForm from "@/components/contact/ContactForm";
import { contactInfo } from "@/lib/contact";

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
                <span>{contactInfo.manager}</span>
              </div>
              <div className="st-c-item">
                <strong>شماره تماس و پشتیبانی:</strong>
                <a href={`tel:${contactInfo.phone}`} dir="ltr">
                  {contactInfo.phone}
                </a>
              </div>
              <div className="st-c-item">
                <strong>آدرس فروشگاه حضوری:</strong>
                <span>{contactInfo.address}</span>
              </div>
              <div className="st-c-item">
                <strong>ساعات کاری:</strong>
                <span>{contactInfo.hours}</span>
              </div>
            </div>
            <div className="st-contact-socials" aria-label="شبکه‌های اجتماعی ELORA GALLERY">
              <span className="st-btn st-btn-primary st-static-pill">گفتگو در واتساپ</span>
              <span className="st-btn st-btn-outline st-static-pill">اینستاگرام ELORA GALLERY</span>
              <span className="st-btn st-btn-outline st-static-pill">تلگرام ELORA GALLERY</span>
            </div>
            <div className="st-map-card">
              <span>
                فروشگاه حضوری ELORA GALLERY
                <br />
                {contactInfo.address}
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
