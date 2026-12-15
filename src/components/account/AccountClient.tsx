"use client";

import Link from "next/link";
import { useState } from "react";
import { useStore } from "@/components/store/StoreProvider";
import { isValidMobile, normalizeDigits } from "@/lib/format";

export default function AccountClient() {
  const { user, login, logout, cartCount, wishlist } = useStore();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");

  function submit(event: React.FormEvent) {
    event.preventDefault();
    setError("");
    if (!isValidMobile(phone.trim())) {
      setError("شماره موبایل باید با ۰۹ شروع شود و ۱۱ رقم باشد.");
      return;
    }
    if (mode === "register" && name.trim().length < 3) {
      setError("نام و نام خانوادگی را کامل وارد کنید.");
      return;
    }
    login({ name: mode === "register" ? name.trim() : "کاربر ELORA GALLERY", phone: normalizeDigits(phone.trim()) });
  }

  if (user) {
    return (
      <div className="st-container">
        <div className="st-account-wrap">
          <div className="st-account-grid">
            <div className="st-account-card">
              <div className="st-profile-head">
                <div className="st-profile-avatar">{user.name.charAt(0)}</div>
                <div>
                  <h2>{user.name}</h2>
                  <span className="st-muted" dir="ltr">
                    {user.phone}
                  </span>
                </div>
              </div>
              <div className="st-dash-grid">
                <div className="st-dash-tile">
                  <strong>{cartCount}</strong>
                  <span>قلم در سبد خرید</span>
                </div>
                <div className="st-dash-tile">
                  <strong>{wishlist.length}</strong>
                  <span>محصول در علاقه‌مندی</span>
                </div>
                <div className="st-dash-tile">
                  <strong>0</strong>
                  <span>سفارش ثبت‌شده</span>
                </div>
                <div className="st-dash-tile">
                  <strong>عادی</strong>
                  <span>سطح باشگاه مشتریان</span>
                </div>
              </div>
              <div className="st-dash-links">
                <Link href="/cart">
                  <span>سبد خرید من</span>
                  <span>←</span>
                </Link>
                <Link href="/track-order">
                  <span>پیگیری سفارش</span>
                  <span>←</span>
                </Link>
                <Link href="/wishlist">
                  <span>علاقه‌مندی‌های من</span>
                  <span>←</span>
                </Link>
                <Link href="/shop">
                  <span>ادامه خرید از فروشگاه</span>
                  <span>←</span>
                </Link>
                <button
                  type="button"
                  onClick={logout}
                  style={{
                    background: "transparent",
                    border: "1px solid var(--st-border)",
                    borderRadius: 12,
                    padding: "10px 14px",
                    fontSize: "0.88rem",
                    fontWeight: 600,
                    color: "#a61d24",
                    cursor: "pointer",
                    textAlign: "right",
                  }}
                >
                  خروج از حساب کاربری
                </button>
              </div>
            </div>

            <div className="st-account-card">
              <h2>پیگیری سفارش</h2>
              <p className="st-auth-note">
                در این نسخه نمونه، سبد خرید و اطلاعات حساب شما به‌صورت محلی در مرورگر ذخیره می‌شود. پس از اتصال به
                ووکامرس یا API فروشگاه، سفارش‌ها و وضعیت ارسال در همین بخش نمایش داده می‌شوند.
              </p>
              <div className="st-empty-state" style={{ marginTop: 16, padding: "32px 16px" }}>
                <h3 style={{ marginTop: 0 }}>هنوز سفارشی ثبت نکرده‌اید</h3>
                <p className="st-muted">اولین استایل خود را از فروشگاه ELORA GALLERY انتخاب کنید.</p>
                <Link href="/shop" className="st-btn st-btn-primary">
                  مشاهده محصولات
                </Link>
              </div>
              <div className="st-store-strip" style={{ gridTemplateColumns: "1fr" }}>
                <div className="st-store-card">
                  <strong>پشتیبانی خرید</strong>
                  <span dir="ltr">09120395715 / 01732521638</span>
                </div>
                <div className="st-store-card">
                  <strong>ساعات پاسخ‌گویی</strong>
                  <span>همه‌روزه از ساعت ۱۰:۰۰ تا ۲۱:۳۰</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="st-container">
      <div className="st-account-wrap">
        <div className="st-account-grid">
          <div className="st-account-card">
            <span className="st-kicker">حساب کاربری ELORA</span>
            <h2>{mode === "login" ? "ورود به حساب" : "ثبت نام در ELORA GALLERY"}</h2>
            <p className="st-auth-note">با شماره موبایل خود وارد شوید؛ خرید سریع‌تر و پیگیری سفارش آسان‌تر.</p>

            <div className="st-auth-tabs">
              <button
                type="button"
                className={mode === "login" ? "is-active" : ""}
                onClick={() => {
                  setMode("login");
                  setError("");
                }}
              >
                ورود
              </button>
              <button
                type="button"
                className={mode === "register" ? "is-active" : ""}
                onClick={() => {
                  setMode("register");
                  setError("");
                }}
              >
                ثبت نام
              </button>
            </div>

            <form className="st-auth-form" onSubmit={submit}>
              {mode === "register" ? (
                <div>
                  <label htmlFor="st-acc-name">نام و نام خانوادگی</label>
                  <input
                    id="st-acc-name"
                    type="text"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="مثلاً: مهسا رضایی"
                  />
                </div>
              ) : null}
              <div>
                <label htmlFor="st-acc-phone">شماره موبایل</label>
                <input
                  id="st-acc-phone"
                  type="tel"
                  dir="ltr"
                  value={phone}
                  onChange={(event) => setPhone(event.target.value)}
                  placeholder="09123456789"
                />
              </div>
              {error ? (
                <p className="st-form-feedback" style={{ color: "#a61d24" }}>
                  {error}
                </p>
              ) : null}
              <button type="submit" className="st-btn st-btn-primary st-w-full">
                {mode === "login" ? "ادامه و ورود" : "ساخت حساب کاربری"}
              </button>
              <p className="st-auth-note">
                با ورود یا ثبت نام، قوانین فروشگاه و حفظ حریم خصوصی ELORA GALLERY را می‌پذیرید.
              </p>
            </form>
          </div>

          <div className="st-account-card">
            <h2>مزایای حساب کاربری</h2>
            <div className="st-dash-links">
              <div className="st-dash-tile">
                <strong>پیگیری سفارش</strong>
                <span>وضعیت پردازش و ارسال مرسوله در یک نگاه</span>
              </div>
              <div className="st-dash-tile">
                <strong>علاقه‌مندی‌ها</strong>
                <span>مدل‌های موردعلاقه خود را ذخیره کنید</span>
              </div>
              <div className="st-dash-tile">
                <strong>مشاوره سایز</strong>
                <span>دسترسی سریع به پشتیبانی واتساپ و تلفنی</span>
              </div>
            </div>
            <div className="st-mt-24">
              <a
                href="https://wa.me/989120395715"
                target="_blank"
                rel="noopener noreferrer"
                className="st-btn st-btn-outline st-w-full"
              >
                گفتگو با پشتیبانی در واتساپ
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
