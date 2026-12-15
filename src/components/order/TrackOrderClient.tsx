"use client";

import { useState } from "react";
import { formatPrice } from "@/lib/format";

type LastOrder = {
  code: string;
  name: string;
  phone: string;
  address: string;
  total: number;
  items: { name: string; qty: number; price: number }[];
  createdAt: number;
};

export default function TrackOrderClient() {
  const [code, setCode] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const [order, setOrder] = useState<LastOrder | null>(null);

  function submit(event: React.FormEvent) {
    event.preventDefault();
    setError("");
    setOrder(null);
    const cleanedCode = code.trim().toUpperCase();
    const cleanedPhone = phone.trim();
    if (!/^ST-\d{4,8}$/.test(cleanedCode)) {
      setError("شماره پیگیری را به شکل ST-123456 وارد کنید.");
      return;
    }
    if (!/^09\d{9}$/.test(cleanedPhone)) {
      setError("شماره موبایل باید با ۰۹ شروع شود و ۱۱ رقم باشد.");
      return;
    }
    try {
      const raw = window.localStorage.getItem("elora-last-order");
      const last = raw ? (JSON.parse(raw) as LastOrder) : null;
      if (last && last.code.toUpperCase() === cleanedCode && last.phone === cleanedPhone) {
        setOrder(last);
      } else {
        setError("سفارشی با این شماره پیگیری و موبایل ثبت نشده است. سفارش خود را ابتدا از سبد خرید ثبت کنید.");
      }
    } catch {
      setError("خواندن اطلاعات سفارش ممکن نبود؛ دوباره تلاش کنید.");
    }
  }

  const steps = ["ثبت سفارش", "آماده‌سازی و بسته‌بندی", "تحویل به شرکت حمل", "تحویل به مشتری"];

  return (
    <div className="st-container" style={{ padding: "12px 18px 56px", maxWidth: 860 }}>
      <div className="st-filter-card">
        <div className="st-filter-card-head">
          <h2>پیگیری سفارش</h2>
        </div>
        <form className="st-shop-filter-form" onSubmit={submit}>
          <div className="st-fgroup">
            <label htmlFor="st-track-code">شماره پیگیری</label>
            <input
              id="st-track-code"
              type="text"
              dir="ltr"
              placeholder="ST-123456"
              value={code}
              onChange={(event) => setCode(event.target.value)}
            />
          </div>
          <div className="st-fgroup">
            <label htmlFor="st-track-phone">شماره موبایل ثبت سفارش</label>
            <input
              id="st-track-phone"
              type="tel"
              dir="ltr"
              placeholder="09123456789"
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
            />
          </div>
          <button type="submit" className="st-btn st-btn-primary st-w-full">
            مشاهده وضعیت سفارش
          </button>
          <p className="st-form-feedback" aria-live="polite">
            {error}
          </p>
        </form>
      </div>

      {order ? (
        <div className="st-filter-card st-mt-24">
          <div className="st-flex-between">
            <h2 style={{ margin: 0, fontSize: "1.05rem" }}>سفارش {order.code}</h2>
            <span className="st-stock-pill in-stock">در حال پردازش</span>
          </div>
          <p className="st-muted" style={{ fontSize: "0.85rem" }}>
            ثبت‌شده در {new Date(order.createdAt).toLocaleDateString("fa-IR")} — مبلغ{" "}
            {formatPrice(order.total)}
          </p>

          <div className="st-steps">
            {steps.map((step, index) => (
              <div key={step} className={`st-step${index < 2 ? " is-done" : ""}`}>
                <span className="st-step-dot">{index + 1}</span>
                <span>{step}</span>
              </div>
            ))}
          </div>

          <div className="st-cart-list" style={{ marginTop: 18 }}>
            {order.items.map((item) => (
              <div className="st-summary-row" key={`${item.name}-${item.qty}`}>
                <span>
                  {item.name} × {item.qty}
                </span>
                <strong>{formatPrice(item.price * item.qty)}</strong>
              </div>
            ))}
          </div>
          <p className="st-filter-note">
            این وضعیت نمونه است؛ پس از اتصال به ووکامرس، وضعیت واقعی مرسوله از همین صفحه نمایش داده می‌شود.
          </p>
        </div>
      ) : null}
    </div>
  );
}
