"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { homeData } from "@/data/home";

const heroLinks = ["/category/women-knitwear", "/category/womens-jackets", "/shop?sort=popularity"];

const slideContents = [
  {
    badge: "NEW COLLECTION · 1405",
    title: "ELORA GALLERY",
    sub: "کالکشن جدید پاییز و زمستان؛ بافت‌های لطیف با رنگ‌بندی اختصاصی",
    cta: "مشاهده کالکشن بافت",
    href: "/category/women-knitwear",
  },
  {
    badge: "کاپشن و پافر زنانه",
    title: "گرمای سبک، استایل مدرن",
    sub: "مدل‌های وارداتی با کیفیت دوخت و رنگ‌بندی خاص برای روزهای سرد",
    cta: "خرید کاپشن زنانه",
    href: "/category/womens-jackets",
  },
  {
    badge: homeData.heroContent.badge,
    title: homeData.heroContent.title,
    sub: homeData.heroContent.sub,
    cta: "خرید از فروشگاه ELORA GALLERY",
    href: "/shop?sort=popularity",
  },
];

export default function HeroSlider() {
  const slides = homeData.hero;
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (slides.length < 2) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [slides.length, index]);

  function go(next: number) {
    setIndex((next + slides.length) % slides.length);
  }

  return (
    <section className="st-hero-section">
      <div className="st-container">
        <h1 className="st-sr-only">ELORA GALLERY — بهترین‌ها رو بپوش</h1>
        <div className="st-hero-slider">
          {slides.map((slide, i) => (
            <div
              key={slide.image}
              className={`st-hero-slide${i === index ? " is-active" : ""}`}
              data-index={i}
            >
              <Link href={heroLinks[i] || "/shop"} className="st-hero-media-link">
                <picture>
                  {slide.mobileImage ? (
                    <source media="(max-width: 767px)" srcSet={slide.mobileImage} />
                  ) : null}
                  <img
                    src={slide.image}
                    alt={slide.alt}
                    fetchPriority={i === 0 ? "high" : "auto"}
                    loading={i === 0 ? "eager" : "lazy"}
                    decoding="async"
                  />
                </picture>
              </Link>

              <div className="st-hero-overlay" />
              <div className="st-hero-content">
                <span className="st-hero-badge">{slideContents[i].badge}</span>
                <h2 className="st-hero-title">{slideContents[i].title}</h2>
                <p className="st-hero-sub">{slideContents[i].sub}</p>
                <Link href={slideContents[i].href} className="st-btn st-btn-primary">
                  <span>{slideContents[i].cta}</span>
                  <span className="st-arrow-glyph">←</span>
                </Link>
              </div>
            </div>
          ))}

          <button
            type="button"
            className="st-hero-arrow st-hero-prev"
            aria-label="اسلاید قبلی"
            onClick={() => go(index - 1)}
          >
            <span className="st-arrow-glyph">→</span>
          </button>
          <button
            type="button"
            className="st-hero-arrow st-hero-next"
            aria-label="اسلاید بعدی"
            onClick={() => go(index + 1)}
          >
            <span className="st-arrow-glyph">←</span>
          </button>
          <div className="st-hero-dots">
            {slides.map((slide, i) => (
              <button
                key={slide.image}
                type="button"
                aria-label={`اسلاید ${i + 1}`}
                className={i === index ? "is-active" : ""}
                onClick={() => go(i)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
