"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { cartKeyOf, useStore } from "@/components/store/StoreProvider";
import { isValidMobile, formatPrice } from "@/lib/format";
import { productHref } from "@/lib/hooks";

const SHIPPING_FLAT = 250_000;
const FREE_SHIPPING_FROM = 5_000_000;

export default function CartClient() {
  const { cart, updateQty, removeFromCart, clearCart, subtotal, user, notify } = useStore();
  const [coupon, setCoupon] = useState("");
  const [couponApplied, setCouponApplied] = useState(false);
  const [name, setName] = useState(user?.name ?? "");
  const [phone, setPhone] = useState(user?.phone ?? "");
  const [address, setAddress] = useState("");
  const [orderCode, setOrderCode] = useState<string | null>(null);
  const [error, setError] = useState("");

  const displayName = name || user?.name || "";
  const displayPhone = phone || user?.phone || "";

  const discount = useMemo(
    () => (couponApplied ? Math.round(subtotal * 0.1) : 0),
    [couponApplied, subtotal],
  );
  const shipping = subtotal === 0 || subtotal - discount >= FREE_SHIPPING_FROM ? 0 : SHIPPING_FLAT;
  const total = Math.max(0, subtotal - discount + shipping);

  function applyCoupon() {
    if (coupon.trim().toUpperCase() === "ELORA10") {
      setCouponApplied(true);
      notify("کد تخفیف اعمال شد ✓", "success");
    } else {
      setCouponApplied(false);
      notify("کد تخفیف معتبر نیست", "error");
    }
  }

  function checkout(event: React.FormEvent) {
    event.preventDefault();
    setError("");
    if (!cart.length) return;
    if (displayName.trim().length < 3) {
      setError("نام و نام خانوادگی را کامل وارد کنید.");
      return;
    }
    if (!isValidMobile(displayPhone.trim())) {
      setError("شماره موبایل باید با ۰۹ شروع شود و ۱۱ رقم باشد.");
      return;
    }
    if (address.trim().length < 10) {
      setError("آدرس تحویل را کامل‌تر وارد کنید.");
      return;
    }
    const code = `ST-${Date.now().toString().slice(-6)}`;
    try {
      window.localStorage.setItem(
        "elora-last-order",
        JSON.stringify({
          code,
          name: displayName,
          phone: displayPhone,
          address,
          total,
          items: cart.map((line) => ({ name: line.name, qty: line.qty, price: line.price })),
          createdAt: Date.now(),
        }),
      );
    } catch {
      /* storage may be unavailable */
    }
    setOrderCode(code);
    clearCart();
    setCouponApplied(false);
    setCoupon("");
    notify("سفارش شما ثبت شد ✓", "success");
  }

  if (orderCode) {
    return (
      <div className="st-container" style={{ padding: "24px 18px 64px" }}>
        <div className="st-empty-state">
          <h2>سفارش شما با موفقیت ثبت شد</h2>
          <p className="st-muted">
            شماره پیگیری سفارش شما: <strong dir="ltr">{orderCode}</strong>
            <br />
            همکاران ELORA GALLERY برای هماهنگی ارسال با شما تماس می‌گیرند.
          </p>
          <div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/shop" className="st-btn st-btn-primary">
              ادامه خرید
            </Link>
            <Link href="/account" className="st-btn st-btn-outline">
              حساب کاربری
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (!cart.length) {
    return (
      <div className="st-container" style={{ padding: "24px 18px 64px" }}>
        <div className="st-empty-state">
          <h2>سبد خرید شما خالی است</h2>
          <p className="st-muted">از جدیدترین مدل‌های ELORA GALLERY دیدن کنید و استایل خودتان را بسازید.</p>
          <Link href="/shop" className="st-btn st-btn-primary">
            رفتن به فروشگاه <span className="st-arrow-glyph">←</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="st-container">
      <div className="st-cart-layout">
        <div className="st-cart-list">
          {cart.map((line) => {
            const key = cartKeyOf(line);
            return (
              <div className="st-cart-line" key={key}>
                <Link href={productHref(line.slug)} className="st-cart-thumb">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={line.image} alt={line.name} />
                </Link>
                <div className="st-cart-info">
                  <Link href={productHref(line.slug)} className="st-cart-name">
                    {line.name}
                  </Link>
                  <div className="st-cart-meta">{line.color ? `رنگ: ${line.color}` : "فری سایز"}</div>
                  <div className="st-cart-controls">
                    <div className="st-qty">
                      <button type="button" onClick={() => updateQty(key, line.qty - 1)} aria-label="کاهش">
                        −
                      </button>
                      <span>{line.qty}</span>
                      <button type="button" onClick={() => updateQty(key, line.qty + 1)} aria-label="افزایش">
                        +
                      </button>
                    </div>
                    <button type="button" className="st-remove" onClick={() => removeFromCart(key)}>
                      حذف از سبد
                    </button>
                  </div>
                </div>
                <div className="st-cart-price">
                  {formatPrice(line.price * line.qty)}
                  <small>{formatPrice(line.price)} × {line.qty}</small>
                </div>
              </div>
            );
          })}

          <div className="st-flex-between" style={{ marginTop: 8 }}>
            <Link href="/shop" className="st-btn st-btn-outline">
              ادامه خرید
            </Link>
            <button type="button" className="st-remove" onClick={clearCart}>
              خالی کردن سبد خرید
            </button>
          </div>
        </div>

        <aside className="st-summary">
          <h2>خلاصه سفارش</h2>
          <div className="st-summary-row">
            <span>تعداد اقلام</span>
            <strong>{cart.reduce((sum, line) => sum + line.qty, 0)} عدد</strong>
          </div>
          <div className="st-summary-row">
            <span>جمع کالاها</span>
            <strong>{formatPrice(subtotal)}</strong>
          </div>
          {discount > 0 ? (
            <div className="st-summary-row">
              <span>تخفیف (ELORA10)</span>
              <strong style={{ color: "#156e32" }}>− {formatPrice(discount)}</strong>
            </div>
          ) : null}
          <div className="st-summary-row">
            <span>هزینه ارسال</span>
            <strong>{shipping === 0 ? "رایگان" : formatPrice(shipping)}</strong>
          </div>
          <div className="st-summary-row st-summary-total">
            <span>مبلغ قابل پرداخت</span>
            <strong>{formatPrice(total)}</strong>
          </div>
          <p className="st-filter-note">
            ارسال برای سفارش‌های بالای {formatPrice(FREE_SHIPPING_FROM)} رایگان است.
          </p>

          <div className="st-coupon">
            <input
              type="text"
              value={coupon}
              onChange={(event) => setCoupon(event.target.value)}
              placeholder="کد تخفیف (ELORA10)"
              aria-label="کد تخفیف"
            />
            <button type="button" onClick={applyCoupon}>
              اعمال
            </button>
          </div>

          <form className="st-checkout-form" onSubmit={checkout}>
            <input
              type="text"
              value={displayName}
              onChange={(event) => setName(event.target.value)}
              placeholder="نام و نام خانوادگی"
            />
            <input
              type="tel"
              dir="ltr"
              value={displayPhone}
              onChange={(event) => setPhone(event.target.value)}
              placeholder="09123456789"
            />
            <textarea
              rows={3}
              value={address}
              onChange={(event) => setAddress(event.target.value)}
              placeholder="آدرس کامل تحویل"
            />
            {error ? <p className="st-form-feedback" style={{ color: "#a61d24" }}>{error}</p> : null}
            <button type="submit" className="st-btn st-btn-primary st-w-full">
              ثبت سفارش و پرداخت <span className="st-arrow-glyph">←</span>
            </button>
            <p className="st-filter-note">
              پرداخت آنلاین از طریق کلیه کارت‌های عضو شتاب و پرداخت اعتباری اسنپ‌پی و ترب‌پی امکان‌پذیر است.
            </p>
          </form>
        </aside>
      </div>
    </div>
  );
}
