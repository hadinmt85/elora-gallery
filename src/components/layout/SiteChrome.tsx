"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { homeData } from "@/data/home";
import { homeCategories } from "@/data/categories";
import { useStore } from "@/components/store/StoreProvider";
import { drawerLinks, mainNav } from "./nav";
import SearchBox from "./SearchBox";

export default function SiteChrome() {
  const pathname = usePathname();
  const { cartCount, user } = useStore();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [focusSearch, setFocusSearch] = useState(false);
  const [catsOpen, setCatsOpen] = useState(true);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawerOpen]);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setDrawerOpen(false);
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  function openDrawer(withSearch = false) {
    setFocusSearch(withSearch);
    setDrawerOpen(true);
  }

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    const clean = href.split("?")[0].split("#")[0];
    return pathname === clean || (clean !== "/" && pathname.startsWith(clean));
  };

  const dockActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <>
      <div className="st-topbar">
        <div className="st-container">
          <p>{homeData.topbar}</p>
        </div>
      </div>

      <header className="st-header" id="elora-top">
        <div className="st-container st-header-inner">
          <div className="st-header-right">
            <button
              type="button"
              className="st-hamburger"
              aria-label="باز کردن منو"
              aria-expanded={drawerOpen}
              aria-controls="st-drawer"
              onClick={() => openDrawer(false)}
            >
              <span />
              <span />
              <span />
            </button>

            <Link href="/" className="st-logo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/logo-elora.svg" alt="ELORA GALLERY" className="st-logo-img" />
              <span className="st-logo-texts">
                <span className="st-logo-title">ELORA GALLERY</span>
                <span className="st-logo-sub">بهترین‌ها رو بپوش</span>
              </span>
            </Link>
          </div>

          <SearchBox variant="desktop" />

          <div className="st-header-actions">
            <Link href="/account" className="st-action-pill" aria-label="حساب کاربری">
              <span className="st-ico-user" aria-hidden="true" />
              <span className="st-hide-mobile">{user ? user.name.split(" ")[0] : "حساب کاربری"}</span>
            </Link>

            <Link href="/cart" className="st-action-pill st-cart-pill" aria-label="سبد خرید">
              <span className="st-ico-bag" aria-hidden="true" />
              <span className="st-hide-mobile">سبد خرید</span>
              <span className="st-cart-count">{cartCount}</span>
            </Link>
          </div>
        </div>

        <nav className="st-desktop-nav" aria-label="دسته‌بندی‌های فروشگاه">
          <div className="st-container st-desktop-nav-inner">
            {mainNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`st-nav-item${isActive(item.href) ? " is-current" : ""}`}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      </header>

      <div
        className={`st-drawer-backdrop${drawerOpen ? " is-open" : ""}`}
        onClick={() => setDrawerOpen(false)}
        aria-hidden="true"
      />
      <aside
        className={`st-drawer${drawerOpen ? " is-open" : ""}`}
        id="st-drawer"
        aria-hidden={!drawerOpen}
      >
        <div className="st-drawer-head">
          <Link href="/" className="st-logo" onClick={() => setDrawerOpen(false)}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/logo-elora.svg" alt="ELORA GALLERY" className="st-logo-img" />
            <span className="st-logo-texts">
              <span className="st-logo-title">ELORA GALLERY</span>
              <span className="st-logo-sub">بهترین‌ها رو بپوش</span>
            </span>
          </Link>
          <button
            type="button"
            className="st-drawer-close"
            aria-label="بستن منو"
            onClick={() => setDrawerOpen(false)}
          >
            ✕
          </button>
        </div>

        <SearchBox
          variant="drawer"
          autoFocus={focusSearch}
          onNavigate={() => setDrawerOpen(false)}
        />

        <div className="st-drawer-links">
          <Link href="/" onClick={() => setDrawerOpen(false)}>
            صفحه اصلی
          </Link>
          <Link href="/shop" onClick={() => setDrawerOpen(false)}>
            فروشگاه ELORA
          </Link>
          <button
            type="button"
            className="st-drawer-acc-btn"
            onClick={() => setCatsOpen((prev) => !prev)}
            aria-expanded={catsOpen}
          >
            <span>دسته‌بندی محصولات</span>
            <span>{catsOpen ? "▴" : "▾"}</span>
          </button>
          <div className={`st-drawer-subcats${catsOpen ? " is-open" : ""}`}>
            {homeCategories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/category/${cat.slug}`}
                onClick={() => setDrawerOpen(false)}
              >
                {cat.name}
              </Link>
            ))}
          </div>
          {drawerLinks.slice(2).map((item) => (
            <Link key={item.href} href={item.href} onClick={() => setDrawerOpen(false)}>
              {item.label}
            </Link>
          ))}
        </div>
      </aside>

      <nav className="st-mobile-dock" aria-label="ناوبری سریع موبایل">
        <div className="st-dock-pill">
          <Link href="/" className={`st-dock-item${dockActive("/") ? " is-active" : ""}`}>
            <span className="st-ico-home" aria-hidden="true" />
            <span>خانه</span>
          </Link>

          <Link
            href="/shop"
            className={`st-dock-item${dockActive("/shop") || dockActive("/category") ? " is-active" : ""}`}
          >
            <span className="st-ico-shop" aria-hidden="true" />
            <span>فروشگاه</span>
          </Link>

          <button
            type="button"
            className="st-dock-item st-dock-search-btn"
            onClick={() => openDrawer(true)}
          >
            <span className="st-dock-center-badge" aria-hidden="true">
              <span className="st-ico-search-light" />
            </span>
            <span>جستجو</span>
          </button>

          <Link
            href="/account"
            className={`st-dock-item${dockActive("/account") ? " is-active" : ""}`}
          >
            <span className="st-ico-user" aria-hidden="true" />
            <span>پروفایل</span>
          </Link>
        </div>

        <button
          type="button"
          className="st-dock-cat-circle"
          aria-label="دسته‌بندی‌ها"
          onClick={() => openDrawer(false)}
        >
          <span className="st-ico-grid" aria-hidden="true" />
          <span>دسته‌بندی</span>
        </button>
      </nav>
    </>
  );
}
