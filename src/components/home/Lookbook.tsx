"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { CSSProperties } from "react";
import { productHref } from "@/lib/hooks";
import { formatPrice } from "@/lib/format";

export type LookbookItem = {
  slug: string;
  code: string;
  title: string;
  image: string;
  price: number;
  oldPrice?: number;
};

export default function Lookbook({ items }: { items: LookbookItem[] }) {
  const [active, setActive] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const sync = () => setIsMobile(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (items.length < 2) return;
    const timer = window.setInterval(() => {
      setActive((prev) => (prev + 1) % items.length);
    }, 2000);
    return () => window.clearInterval(timer);
  }, [items.length, active]);

  const total = items.length;
  const frontSpread = isMobile ? 112 : 250;
  const backSpread = isMobile ? 64 : 155;

  function go(next: number) {
    setActive((next + total) % total);
  }

  function styleFor(index: number): CSSProperties {
    let offset = index - active;
    if (offset > total / 2) offset -= total;
    if (offset < -total / 2) offset += total;

    const abs = Math.abs(offset);
    let x = 0;
    let y = 0;
    let scale = 1;
    let opacity = 1;
    let z = 20;

    if (offset === 0) {
      scale = 1.03;
    } else if (abs === 1) {
      x = offset * frontSpread;
      y = -18;
      scale = 0.84;
      opacity = 0.96;
      z = 14;
    } else if (abs === 2) {
      x = (offset > 0 ? 1 : -1) * backSpread;
      y = -48;
      scale = 0.64;
      opacity = isMobile ? 0 : 0.68;
      z = 6;
    } else {
      y = -60;
      scale = 0.5;
      opacity = 0;
      z = 1;
    }

    return {
      transform: `translate3d(${x}px, ${y}px, 0) scale(${scale})`,
      opacity,
      zIndex: z,
      pointerEvents: opacity === 0 ? "none" : "auto",
    };
  }

  const current = items[active];

  return (
    <>
      <div className="st-stage-wrap">
        <div className="st-stage-models">
          {items.map((item, index) => (
            <div
              key={item.code}
              className={`st-stage-item is-arch${index === active ? " is-center" : ""}`}
              style={styleFor(index)}
              onClick={() => go(index)}
              role="button"
              tabIndex={0}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") go(index);
              }}
              aria-label={item.title}
            >
              <div className="st-arch-frame">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={item.image} alt={item.title} loading="lazy" decoding="async" />
              </div>
            </div>
          ))}
        </div>

        <div className="st-stage-disc" aria-hidden="true" />

        <Link href={productHref(current.slug)} className="st-stage-buy-btn">
          <span className="st-ico-bag-light" aria-hidden="true" />
          <span>خرید این محصول</span>
        </Link>
      </div>

      <div className="st-stage-info">
        <span className="st-stage-code">{current.code}</span>
        <h3 className="st-stage-title">{current.title}</h3>
        <p className="st-stage-features" />
        <div className="st-stage-prices">
          {current.oldPrice && current.oldPrice > current.price ? (
            <>
              <del>{formatPrice(current.oldPrice)}</del>
              <strong>{formatPrice(current.price)}</strong>
            </>
          ) : (
            <strong>{formatPrice(current.price)}</strong>
          )}
        </div>

        <div className="st-stage-nav">
          <button type="button" className="st-slider-btn" aria-label="استایل قبلی" onClick={() => go(active - 1)}>
            <span className="st-arrow-glyph">→</span>
          </button>
          <div className="st-stage-dots">
            {items.map((item, index) => (
              <button
                key={item.code}
                type="button"
                aria-label={`استایل ${index + 1}`}
                className={index === active ? "is-active" : ""}
                onClick={() => go(index)}
              />
            ))}
          </div>
          <button type="button" className="st-slider-btn" aria-label="استایل بعدی" onClick={() => go(active + 1)}>
            <span className="st-arrow-glyph">←</span>
          </button>
        </div>
      </div>
    </>
  );
}
