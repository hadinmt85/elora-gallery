"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

export type CartItem = {
  id: number;
  slug: string;
  name: string;
  price: number;
  image: string;
  color?: string;
  qty: number;
};

export type StoreUser = { name: string; phone: string };

type ToastItem = { id: number; text: string; kind: "default" | "success" | "error" };

type StoreValue = {
  cart: CartItem[];
  addToCart: (item: Omit<CartItem, "qty">, qty?: number) => void;
  updateQty: (key: string, qty: number) => void;
  removeFromCart: (key: string) => void;
  clearCart: () => void;
  cartCount: number;
  subtotal: number;
  wishlist: number[];
  toggleWishlist: (id: number) => void;
  isWishlisted: (id: number) => boolean;
  user: StoreUser | null;
  login: (user: StoreUser) => void;
  logout: () => void;
  notify: (text: string, kind?: ToastItem["kind"]) => void;
};

export const cartKeyOf = (item: { id: number; color?: string }) =>
  `${item.id}::${item.color || ""}`;

const StoreContext = createContext<StoreValue | null>(null);
const STORAGE_KEY = "seti-store-v1";

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [user, setUser] = useState<StoreUser | null>(null);
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const [loaded, setLoaded] = useState(false);
  const toastId = useRef(0);

  useEffect(() => {
    const hydrate = () => {
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (!raw) return;
        const parsed = JSON.parse(raw) as {
          cart?: CartItem[];
          wishlist?: number[];
          user?: StoreUser | null;
        };
        if (Array.isArray(parsed.cart)) setCart(parsed.cart);
        if (Array.isArray(parsed.wishlist)) setWishlist(parsed.wishlist);
        if (parsed.user) setUser(parsed.user);
      } catch {
        /* ignore corrupted storage */
      }
      setLoaded(true);
    };
    hydrate();
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ cart, wishlist, user }));
    } catch {
      /* storage may be unavailable */
    }
  }, [cart, wishlist, user, loaded]);

  const notify = useCallback((text: string, kind: ToastItem["kind"] = "default") => {
    const id = ++toastId.current;
    setToasts((prev) => [...prev, { id, text, kind }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 2600);
  }, []);

  const addToCart = useCallback(
    (item: Omit<CartItem, "qty">, qty = 1) => {
      const key = cartKeyOf(item);
      setCart((prev) => {
        const found = prev.find((line) => cartKeyOf(line) === key);
        if (found) {
          return prev.map((line) =>
            cartKeyOf(line) === key ? { ...line, qty: line.qty + qty } : line,
          );
        }
        return [...prev, { ...item, qty }];
      });
      notify("به سبد خرید اضافه شد ✓", "success");
    },
    [notify],
  );

  const updateQty = useCallback((key: string, qty: number) => {
    setCart((prev) =>
      prev.flatMap((line) => {
        if (cartKeyOf(line) !== key) return [line];
        if (qty <= 0) return [];
        return [{ ...line, qty }];
      }),
    );
  }, []);

  const removeFromCart = useCallback((key: string) => {
    setCart((prev) => prev.filter((line) => cartKeyOf(line) !== key));
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const toggleWishlist = useCallback(
    (id: number) => {
      setWishlist((prev) => {
        const exists = prev.includes(id);
        notify(exists ? "از علاقه‌مندی‌ها حذف شد" : "به علاقه‌مندی‌ها اضافه شد ✓", exists ? "default" : "success");
        return exists ? prev.filter((x) => x !== id) : [...prev, id];
      });
    },
    [notify],
  );

  const isWishlisted = useCallback((id: number) => wishlist.includes(id), [wishlist]);

  const login = useCallback(
    (nextUser: StoreUser) => {
      setUser(nextUser);
      notify(`خوش آمدید ${nextUser.name} ✓`, "success");
    },
    [notify],
  );

  const logout = useCallback(() => {
    setUser(null);
    notify("از حساب کاربری خارج شدید");
  }, [notify]);

  const { cartCount, subtotal } = useMemo(() => {
    return cart.reduce(
      (acc, line) => ({
        cartCount: acc.cartCount + line.qty,
        subtotal: acc.subtotal + line.qty * line.price,
      }),
      { cartCount: 0, subtotal: 0 },
    );
  }, [cart]);

  const value = useMemo<StoreValue>(
    () => ({
      cart,
      addToCart,
      updateQty,
      removeFromCart,
      clearCart,
      cartCount,
      subtotal,
      wishlist,
      toggleWishlist,
      isWishlisted,
      user,
      login,
      logout,
      notify,
    }),
    [
      cart,
      addToCart,
      updateQty,
      removeFromCart,
      clearCart,
      cartCount,
      subtotal,
      wishlist,
      toggleWishlist,
      isWishlisted,
      user,
      login,
      logout,
      notify,
    ],
  );

  return (
    <StoreContext.Provider value={value}>
      {children}
      <div className="st-toast-host" role="status" aria-live="polite">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`st-toast${toast.kind !== "default" ? ` is-${toast.kind}` : ""}`}
          >
            {toast.text}
          </div>
        ))}
      </div>
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}
