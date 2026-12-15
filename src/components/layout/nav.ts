export type NavLink = { label: string; href: string };

export const categoryLinks: NavLink[] = [
  { label: "بافت", href: "/category/women-knitwear" },
  { label: "کت زنانه", href: "/category/womens-blazers" },
  { label: "شومز", href: "/category/%d8%b4%d9%88%d9%85%db%8c%d8%b2" },
  { label: "شومیز زنانه", href: "/category/womens-blouses" },
  { label: "مانتو زنانه", href: "/category/womens-mantoo" },
  { label: "بامبر زنانه", href: "/category/womens-bomber-jacket" },
  { label: "کاپشن زنانه", href: "/category/womens-jackets" },
  { label: "شلوار زنانه", href: "/category/womens-pants" },
  { label: "پالتو زنانه", href: "/category/womens-coats" },
  { label: "پیراهن زنانه", href: "/category/womens-dresses" },
];

export const mainNav: NavLink[] = [
  { label: "صفحه اصلی", href: "/" },
  { label: "فروشگاه ELORA", href: "/shop" },
  ...categoryLinks.slice(0, 7),
  { label: "مجله استایل", href: "/blog" },
  { label: "درباره ما", href: "/about" },
  { label: "تماس با ما", href: "/contact" },
];

export const drawerLinks: NavLink[] = [
  { label: "صفحه اصلی", href: "/" },
  { label: "فروشگاه ELORA", href: "/shop" },
  { label: "پیشنهادهای تخفیف‌دار", href: "/shop?sale=1" },
  { label: "ویترین سه‌بعدی ۳۶۰ درجه", href: "/#elora-lookbook" },
  { label: "مجله و مقالات", href: "/blog" },
  { label: "درباره ELORA GALLERY", href: "/about" },
  { label: "تماس با ما", href: "/contact" },
];
