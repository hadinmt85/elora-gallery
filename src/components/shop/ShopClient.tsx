"use client";

import { useEffect, useMemo, useState } from "react";
import { usePathname } from "next/navigation";
import ProductCard from "@/components/product/ProductCard";
import type { CardProduct } from "@/components/product/ProductCard";
import { contactInfo } from "@/lib/contact";

export type ShopCategory = { slug: string; name: string; count: number };

export type ShopFilters = {
  q: string;
  category: string;
  sale: boolean;
  inStock: boolean;
  min: string;
  max: string;
  sort: string;
  page: number;
};

const PAGE_SIZE = 12;

const sortOptions = [
  { key: "date", label: "جدیدترین" },
  { key: "popularity", label: "پرفروش‌ترین" },
  { key: "price", label: "ارزان‌ترین" },
  { key: "price-desc", label: "گران‌ترین" },
];

const normalize = (value: string) =>
  value
    .replace(/ي/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/\u200c/g, " ")
    .toLowerCase();

export default function ShopClient({
  products,
  categories,
  initial,
}: {
  products: CardProduct[];
  categories: ShopCategory[];
  initial: Partial<ShopFilters>;
}) {
  const pathname = usePathname();
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [filters, setFilters] = useState<ShopFilters>({
    q: initial.q ?? "",
    category: initial.category ?? "",
    sale: initial.sale ?? false,
    inStock: initial.inStock ?? false,
    min: initial.min ?? "",
    max: initial.max ?? "",
    sort: initial.sort ?? "date",
    page: initial.page ?? 1,
  });

  const [draft, setDraft] = useState({
    q: initial.q ?? "",
    category: initial.category ?? "",
    sale: initial.sale ?? false,
    inStock: initial.inStock ?? false,
    min: initial.min ?? "",
    max: initial.max ?? "",
  });

  useEffect(() => {
    if (pathname !== "/shop") return;
    const params = new URLSearchParams();
    if (filters.q) params.set("q", filters.q);
    if (filters.category) params.set("category", filters.category);
    if (filters.sale) params.set("sale", "1");
    if (filters.inStock) params.set("inStock", "1");
    if (filters.min) params.set("min", filters.min);
    if (filters.max) params.set("max", filters.max);
    if (filters.sort && filters.sort !== "date") params.set("sort", filters.sort);
    if (filters.page > 1) params.set("page", String(filters.page));
    const query = params.toString();
    window.history.replaceState(null, "", query ? `/shop?${query}` : "/shop");
  }, [filters, pathname]);

  const filtered = useMemo(() => {
    const q = normalize(filters.q.trim());
    const min = Number(filters.min) || 0;
    const max = Number(filters.max) || Infinity;
    const list = products.filter((product) => {
      if (q) {
        const haystack = normalize(`${product.name} ${product.category}`);
        if (!haystack.includes(q)) return false;
      }
      if (filters.category) {
        const names = product.categoryNames?.length ? product.categoryNames : [product.category];
        if (!names.some((name) => normalize(name) === normalize(filters.category))) return false;
      }
      if (filters.sale && !product.onSale) return false;
      if (filters.inStock && product.inStock === false) return false;
      if (product.price < min || product.price > max) return false;
      return true;
    });

    switch (filters.sort) {
      case "popularity":
        list.sort((a, b) => (b.sales || 0) - (a.sales || 0));
        break;
      case "price":
        list.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list.sort((a, b) => b.price - a.price);
        break;
      case "sale":
        list.sort((a, b) => Number(b.onSale) - Number(a.onSale));
        break;
      default:
        break;
    }
    return list;
  }, [products, filters]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(filters.page, totalPages);
  const pageItems = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  function applyDraft(event: React.FormEvent) {
    event.preventDefault();
    setFilters((prev) => ({ ...prev, ...draft, page: 1 }));
  }

  function reset() {
    const clean = { q: "", category: "", sale: false, inStock: false, min: "", max: "" };
    setDraft(clean);
    setFilters({ ...clean, sort: "date", page: 1 });
  }

  const activeCategory = categories.find((category) => normalize(category.name) === normalize(filters.category));

  return (
    <div className="st-shop-layout">
      <aside className={`st-shop-sidebar${filtersOpen ? " is-open" : ""}`}>
        <div className="st-filter-card">
          <div className="st-filter-card-head">
            <h2>فیلتر محصولات</h2>
            <button type="button" className="st-reset-link" onClick={reset} style={{ background: "none", border: "none", cursor: "pointer", padding: 0 }}>
              حذف فیلترها
            </button>
          </div>
          <form className="st-shop-filter-form" onSubmit={applyDraft}>
            <div className="st-fgroup">
              <label htmlFor="st-f-search">جستجو در فروشگاه</label>
              <input
                type="search"
                id="st-f-search"
                value={draft.q}
                onChange={(event) => setDraft({ ...draft, q: event.target.value })}
                placeholder="نام مدل یا پارچه..."
              />
            </div>
            <div className="st-fgroup">
              <label htmlFor="st-f-cat">دسته‌بندی</label>
              <select
                id="st-f-cat"
                value={draft.category}
                onChange={(event) => setDraft({ ...draft, category: event.target.value })}
              >
                <option value="">همه دسته‌بندی‌ها</option>
                {categories.map((category) => (
                  <option key={category.slug} value={category.name}>
                    {category.name} ({category.count})
                  </option>
                ))}
              </select>
            </div>
            <div className="st-fgroup">
              <label>محدوده قیمت (تومان)</label>
              <div className="st-price-inputs">
                <input
                  type="number"
                  inputMode="numeric"
                  value={draft.min}
                  onChange={(event) => setDraft({ ...draft, min: event.target.value })}
                  placeholder="از قیمت"
                />
                <input
                  type="number"
                  inputMode="numeric"
                  value={draft.max}
                  onChange={(event) => setDraft({ ...draft, max: event.target.value })}
                  placeholder="تا قیمت"
                />
              </div>
            </div>
            <div className="st-fgroup st-fchecks">
              <label>
                <input
                  type="checkbox"
                  checked={draft.sale}
                  onChange={(event) => setDraft({ ...draft, sale: event.target.checked })}
                />
                فقط کالاهای تخفیف‌دار
              </label>
              <label>
                <input
                  type="checkbox"
                  checked={draft.inStock}
                  onChange={(event) => setDraft({ ...draft, inStock: event.target.checked })}
                />
                فقط کالاهای موجود در انبار
              </label>
            </div>
            <button type="submit" className="st-btn st-btn-primary st-w-full">
              اعمال فیلترها
            </button>
            <p className="st-filter-note">
              برای مشاوره انتخاب سایز می‌توانید پیش از خرید با تلفن پشتیبانی{" "}
              <span dir="ltr">{contactInfo.phone}</span> در ارتباط باشید.
            </p>
          </form>
        </div>
      </aside>

      <div>
        <button
          type="button"
          className={`st-filter-toggle${filtersOpen ? " is-open" : ""}`}
          onClick={() => setFiltersOpen((prev) => !prev)}
          aria-expanded={filtersOpen}
        >
          <span>فیلتر و جستجوی محصولات</span>
          <span aria-hidden="true">{filtersOpen ? "▴" : "▾"}</span>
        </button>
        <div className="st-shop-toolbar">
          <div className="st-shop-count">
            <strong>{filtered.length}</strong> محصول یافت شد
          </div>
          <div className="st-sort-pills">
            {sortOptions.map((option) => (
              <button
                key={option.key}
                type="button"
                className={`st-filter-btn${filters.sort === option.key ? " is-active" : ""}`}
                onClick={() => setFilters({ ...filters, sort: option.key, page: 1 })}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        {(filters.q || activeCategory || filters.sale || filters.min || filters.max || filters.inStock) && (
          <div className="st-active-chips">
            {filters.q ? (
              <span className="st-chip">
                جستجو: {filters.q}
                <button type="button" onClick={() => { setDraft({ ...draft, q: "" }); setFilters({ ...filters, q: "", page: 1 }); }}>
                  ✕
                </button>
              </span>
            ) : null}
            {activeCategory ? (
              <span className="st-chip">
                {activeCategory.name}
                <button type="button" onClick={() => { setDraft({ ...draft, category: "" }); setFilters({ ...filters, category: "", page: 1 }); }}>
                  ✕
                </button>
              </span>
            ) : null}
            {filters.sale ? (
              <span className="st-chip">
                تخفیف‌دار
                <button type="button" onClick={() => { setDraft({ ...draft, sale: false }); setFilters({ ...filters, sale: false, page: 1 }); }}>
                  ✕
                </button>
              </span>
            ) : null}
            {filters.inStock ? (
              <span className="st-chip">
                موجود در انبار
                <button type="button" onClick={() => { setDraft({ ...draft, inStock: false }); setFilters({ ...filters, inStock: false, page: 1 }); }}>
                  ✕
                </button>
              </span>
            ) : null}
          </div>
        )}

        {pageItems.length === 0 ? (
          <div className="st-empty-state">
            <h2>محصولی با این فیلترها پیدا نشد</h2>
            <p className="st-muted">فیلترها را تغییر دهید یا همه محصولات فروشگاه را ببینید.</p>
            <button type="button" className="st-btn st-btn-primary" onClick={reset}>
              نمایش همه محصولات
            </button>
          </div>
        ) : (
          <div className="st-shop-grid">
            {pageItems.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}

        {totalPages > 1 ? (
          <div className="st-pagination">
            {Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => (
              <button
                key={page}
                type="button"
                className={`st-page-num${page === currentPage ? " is-current" : ""}`}
                onClick={() => setFilters({ ...filters, page })}
              >
                {page}
              </button>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}
