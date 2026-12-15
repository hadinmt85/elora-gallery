"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { searchIndex } from "@/data/searchIndex";
import { formatPrice } from "@/lib/format";
import { productHref } from "@/lib/hooks";

const normalize = (value: string) =>
  value
    .replace(/ي/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/\u200c/g, " ")
    .replace(/[ًٌٍَُِّْ]/g, "")
    .toLowerCase()
    .trim();

export default function SearchBox({
  variant = "desktop",
  autoFocus = false,
  onNavigate,
}: {
  variant?: "desktop" | "drawer";
  autoFocus?: boolean;
  onNavigate?: () => void;
}) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const results = useMemo(() => {
    const q = normalize(query);
    if (q.length < 2) return [];
    return searchIndex
      .filter((item) => normalize(item.name).includes(q) || normalize(item.category).includes(q))
      .slice(0, 5);
  }, [query]);

  useEffect(() => {
    if (autoFocus) {
      const timer = window.setTimeout(() => inputRef.current?.focus(), 260);
      return () => window.clearTimeout(timer);
    }
  }, [autoFocus]);

  useEffect(() => {
    function onOutside(event: MouseEvent) {
      if (!wrapRef.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onOutside);
    return () => document.removeEventListener("mousedown", onOutside);
  }, []);

  function submit(event: React.FormEvent) {
    event.preventDefault();
    const q = query.trim();
    setOpen(false);
    onNavigate?.();
    router.push(q ? `/shop?q=${encodeURIComponent(q)}` : "/shop");
  }

  const dropdownClass = variant === "desktop" ? "st-search-dropdown" : "st-drawer-search-results";
  const isOpen = open && query.trim().length >= 2;

  return (
    <div className={variant === "desktop" ? "st-search-wrap" : "st-drawer-search-wrap"} ref={wrapRef}>
      <form
        role="search"
        className={variant === "desktop" ? "st-search-form" : "st-drawer-search"}
        onSubmit={submit}
        autoComplete="off"
      >
        <input
          ref={inputRef}
          type="search"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          aria-label="جستجوی محصول"
          placeholder={
            variant === "desktop"
              ? "جستجو در میان مدل‌های مانتو، بافت، شومیز، کت..."
              : "جستجوی محصول..."
          }
        />
        <button
          type="submit"
          aria-label="جستجو"
          className={variant === "desktop" ? "st-search-submit-btn" : undefined}
        >
          {variant === "desktop" ? (
            <span className="st-ico-search" aria-hidden="true" />
          ) : (
            "جستجو"
          )}
        </button>
      </form>

      <div
        className={`${dropdownClass}${isOpen ? " is-open" : ""}`}
        role="listbox"
        aria-label="پیشنهادهای جستجو"
      >
        {isOpen && results.length === 0 ? (
          <div className="st-s-empty">محصولی با عبارت «{query.trim()}» یافت نشد</div>
        ) : null}
        {isOpen
          ? results.map((item) => (
              <Link
                key={item.id}
                href={productHref(item.slug)}
                className="st-s-item"
                onClick={() => {
                  setOpen(false);
                  onNavigate?.();
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={item.image} alt="" />
                <span className="st-s-item-info">
                  <span className="st-s-item-title">{item.name}</span>
                  <span className="st-s-item-meta">{item.category}</span>
                </span>
                <span className="st-s-item-price">{formatPrice(item.price)}</span>
              </Link>
            ))
          : null}
        {isOpen ? (
          <Link
            href={`/shop?q=${encodeURIComponent(query.trim())}`}
            className="st-s-all-link"
            onClick={() => {
              setOpen(false);
              onNavigate?.();
            }}
          >
            مشاهده همه نتایج برای «{query.trim()}» ←
          </Link>
        ) : null}
      </div>
    </div>
  );
}
