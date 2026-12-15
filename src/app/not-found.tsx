import Link from "next/link";

export default function NotFound() {
  return (
    <>
      <section className="st-page-banner">
        <div className="st-container">
          <nav className="st-breadcrumb" aria-label="مسیر صفحه">
            <Link href="/">صفحه اصلی</Link>
            <span>/</span>
            <span>صفحه یافت نشد</span>
          </nav>
          <h1>صفحه‌ای که دنبالش بودید پیدا نشد</h1>
          <p>ممکن است آدرس تغییر کرده باشد یا محصول از فروشگاه حذف شده باشد.</p>
        </div>
      </section>

      <section className="st-section">
        <div className="st-container">
          <div className="st-empty-state">
            <h2>خطای ۴۰۴</h2>
            <p className="st-muted">از فروشگاه ELORA GALLERY دیدن کنید یا به صفحه اصلی برگردید.</p>
            <div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap" }}>
              <Link href="/" className="st-btn st-btn-primary">
                صفحه اصلی
              </Link>
              <Link href="/shop" className="st-btn st-btn-outline">
                فروشگاه ELORA
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
