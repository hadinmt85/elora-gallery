"use client";

import { useState } from "react";
import { isValidMobile } from "@/lib/format";

export default function ContactForm() {
  const [state, setState] = useState({ name: "", phone: "", subject: "", message: "" });
  const [feedback, setFeedback] = useState("");
  const [error, setError] = useState("");

  function submit(event: React.FormEvent) {
    event.preventDefault();
    setError("");
    if (state.name.trim().length < 3) {
      setError("نام و نام خانوادگی را کامل وارد کنید.");
      return;
    }
    if (!isValidMobile(state.phone.trim())) {
      setError("شماره تماس باید با ۰۹ شروع شود و ۱۱ رقم باشد.");
      return;
    }
    if (state.message.trim().length < 10) {
      setError("متن پیام را کامل‌تر بنویسید.");
      return;
    }
    setFeedback("پیام شما ثبت شد. کارشناسان ELORA GALLERY در اولین فرصت با شما تماس می‌گیرند.");
    setState({ name: "", phone: "", subject: "", message: "" });
  }

  return (
    <form className="st-contact-form" onSubmit={submit}>
      <div className="st-fgroup">
        <label htmlFor="st-c-name">نام و نام خانوادگی</label>
        <input
          type="text"
          id="st-c-name"
          value={state.name}
          onChange={(event) => setState({ ...state, name: event.target.value })}
          placeholder="مثلاً: مهسا رضایی"
        />
      </div>
      <div className="st-fgroup">
        <label htmlFor="st-c-phone">شماره تماس</label>
        <input
          type="tel"
          id="st-c-phone"
          dir="ltr"
          value={state.phone}
          onChange={(event) => setState({ ...state, phone: event.target.value })}
          placeholder="0912..."
        />
      </div>
      <div className="st-fgroup">
        <label htmlFor="st-c-subject">موضوع پیام</label>
        <input
          type="text"
          id="st-c-subject"
          value={state.subject}
          onChange={(event) => setState({ ...state, subject: event.target.value })}
          placeholder="مشاوره سایز، پیگیری سفارش یا همکاری"
        />
      </div>
      <div className="st-fgroup">
        <label htmlFor="st-c-msg">متن پیام شما</label>
        <textarea
          id="st-c-msg"
          rows={4}
          value={state.message}
          onChange={(event) => setState({ ...state, message: event.target.value })}
          placeholder="پیام خود را بنویسید..."
        />
      </div>
      <button type="submit" className="st-btn st-btn-primary st-w-full">
        ارسال پیام ←
      </button>
      <div className="st-form-feedback" aria-live="polite">
        {error ? <span style={{ color: "#a61d24" }}>{error}</span> : feedback}
      </div>
    </form>
  );
}
