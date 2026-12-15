import Link from "next/link";
import { homeData } from "@/data/home";

const quickLinks = [
  { label: "صفحه اصلی", href: "/" },
  { label: "فروشگاه ELORA", href: "/shop" },
  { label: "درباره ما", href: "/about" },
  { label: "مجله و مقالات", href: "/blog" },
  { label: "تماس با ما", href: "/contact" },
];

const buyerLinks = [
  { label: "رویه‌های ارسال کالا", href: "/shipping" },
  { label: "پیگیری سفارش", href: "/track-order" },
  { label: "سوالات متداول", href: "/faq" },
  { label: "قوانین و مقررات", href: "/terms" },
  { label: "حریم خصوصی", href: "/privacy" },
  { label: "سبد خرید", href: "/cart" },
];

export default function SiteFooter() {
  const { footer } = homeData;

  return (
    <footer className="st-footer" id="elora-footer">
      <div className="st-container st-footer-grid">
        <div className="st-footer-col">
          <Link href="/" className="st-logo st-logo-light">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/logo-elora.svg" alt="ELORA GALLERY" className="st-logo-img" />
            <span className="st-logo-texts">
              <span className="st-logo-title">ELORA GALLERY</span>
              <span className="st-logo-sub">بهترین‌ها رو بپوش</span>
            </span>
          </Link>
          <p className="st-footer-desc">{footer.desc}</p>
          <div className="st-footer-socials">
            {footer.socials.map((social) => (
              <a key={social.label} href={social.link} target="_blank" rel="noopener noreferrer">
                {social.label}
              </a>
            ))}
          </div>
        </div>

        <div className="st-footer-col">
          <h3>دسترسی سریع</h3>
          <ul>
            {quickLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="st-footer-col">
          <h3>راهنمای خریداران</h3>
          <ul>
            {buyerLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="st-footer-col">
          <h3>ارتباط با ما و نمادهای اعتماد</h3>
          <ul className="st-footer-contact">
            <li>
              <strong>مدیریت:</strong> سهیلا تربتی نژاد
            </li>
            <li>
              <strong>شماره تماس:</strong>{" "}
              <a href="tel:09120395715" dir="ltr">
                09120395715 / 01732521638
              </a>
            </li>
            <li>
              <strong>آدرس:</strong> گرگان، پاساژ تندیس، طبقه منفی یک (فروشگاه حضوری ELORA GALLERY)
            </li>
            <li>
              <strong>ساعات کاری:</strong> همه‌روزه از ساعت ۱۰:۰۰ تا ۲۱:۳۰
            </li>
          </ul>

          <div className="st-enamad-box">
            <a
              href="https://trustseal.enamad.ir/?id=432434&Code=AsjdY0aF13PNuM0R8bqDoi2EKxvID0Jg"
              target="_blank"
              rel="noopener noreferrer"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/enamad.svg" alt="نماد اعتماد الکترونیکی" style={{ cursor: "pointer" }} />
            </a>
          </div>
        </div>
      </div>

      <div className="st-footer-bottom">
        <div className="st-container st-footer-bottom-inner">
          <p>© 2026 — تمامی حقوق مادی و معنوی این وب‌سایت متعلق به فروشگاه پوشاک زنانه ELORA GALLERY است.</p>
          <p className="st-agency-credit">
            <a href={footer.creditLink} target="_blank" rel="noopener noreferrer">
              {footer.credit}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
