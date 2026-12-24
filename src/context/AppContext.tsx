import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { PRODUCTS } from '../data';
import { t, type TranslationKey } from '../translations';
import type { CartItem, Language, Product } from '../types';

interface AppContextValue {
  lang: Language;
  setLang: (l: Language) => void;
  tr: (key: TranslationKey) => string;
  dir: 'rtl' | 'ltr';
  cart: CartItem[];
  addToCart: (productId: string, qty?: number) => void;
  updateQty: (productId: string, qty: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  cartCount: number;
  cartTotal: number;
  getProduct: (id: string) => Product | undefined;
  isCartOpen: boolean;
  setCartOpen: (v: boolean) => void;
  toast: string | null;
  openDemoNotice: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Language>('ar');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setCartOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const dir: 'rtl' | 'ltr' = lang === 'ar' ? 'rtl' : 'ltr';

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
  }, [lang, dir]);

  const tr = useCallback((key: TranslationKey) => t(lang, key), [lang]);

  const getProduct = useCallback(
    (id: string) => PRODUCTS.find((p) => p.id === id),
    []
  );

  const addToCart = useCallback((productId: string, qty = 1) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.productId === productId);
      if (existing) {
        return prev.map((i) =>
          i.productId === productId ? { ...i, quantity: i.quantity + qty } : i
        );
      }
      return [...prev, { productId, quantity: qty }];
    });
  }, []);

  const updateQty = useCallback((productId: string, qty: number) => {
    setCart((prev) =>
      qty <= 0
        ? prev.filter((i) => i.productId !== productId)
        : prev.map((i) => (i.productId === productId ? { ...i, quantity: qty } : i))
    );
  }, []);

  const removeFromCart = useCallback((productId: string) => {
    setCart((prev) => prev.filter((i) => i.productId !== productId));
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const cartCount = useMemo(
    () => cart.reduce((s, i) => s + i.quantity, 0),
    [cart]
  );

  const cartTotal = useMemo(
    () =>
      cart.reduce((s, i) => {
        const p = PRODUCTS.find((pr) => pr.id === i.productId);
        return s + (p ? p.priceTnd * i.quantity : 0);
      }, 0),
    [cart]
  );

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2200);
  }, []);

  const handleAddToCart = useCallback(
    (productId: string, qty = 1) => {
      addToCart(productId, qty);
      const p = PRODUCTS.find((pr) => pr.id === productId);
      const name = p ? (lang === 'ar' ? p.nameAr : p.nameFr) : '';
      showToast(`${t(lang, 'addedToCart')} — ${name}`);
    },
    [addToCart, lang, showToast]
  );

  const openDemoNotice = useCallback(() => {
    window.alert(`${t(lang, 'noRealOrders')}\n\n${t(lang, 'contactPending')}`);
  }, [lang]);

  const value: AppContextValue = {
    lang,
    setLang,
    tr,
    dir,
    cart,
    addToCart: handleAddToCart,
    updateQty,
    removeFromCart,
    clearCart,
    cartCount,
    cartTotal,
    getProduct,
    isCartOpen,
    setCartOpen,
    toast,
    openDemoNotice,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}

export function useReveal<T extends HTMLElement = HTMLDivElement>() {
  return useCallback((el: T | null) => {
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('revealed');
            obs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    obs.observe(el);
  }, []);
}
