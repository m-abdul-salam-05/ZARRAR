import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  useCallback,
  type ReactNode,
} from 'react';
import { toast } from 'sonner';
import { SITE_CONFIG } from '../data/siteConfig';
import type { ImageCrop } from '../data/products';

export interface CartItem {
  key: string; // id::variant
  id: string;
  slug: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: ImageCrop;
  categoryLabel: string;
  variant?: string;
  quantity: number;
  isGiftSet?: boolean;
}

interface StoreContextValue {
  cart: CartItem[];
  wishlist: string[];
  recentlyViewed: string[];
  promoCode: string;
  isCartOpen: boolean;
  isSearchOpen: boolean;
  isMobileMenuOpen: boolean;
  setCartOpen: (open: boolean) => void;
  setSearchOpen: (open: boolean) => void;
  setMobileMenuOpen: (open: boolean) => void;
  addToCart: (item: Omit<CartItem, 'key' | 'quantity'>, qty?: number, openDrawer?: boolean) => void;
  removeFromCart: (key: string) => void;
  updateQuantity: (key: string, quantity: number) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string, productName?: string) => void;
  isWishlisted: (productId: string) => boolean;
  recordRecentlyViewed: (productId: string) => void;
  applyPromoCode: (code: string) => { ok: boolean; message: string };
  removePromoCode: () => void;
  cartCount: number;
  subtotal: number;
  discountAmount: number;
  shippingFee: number;
  total: number;
}

const STORAGE_KEYS = {
  cart: 'zarrar_cart_v1',
  wishlist: 'zarrar_wishlist_v1',
  recent: 'zarrar_recent_v1',
  promo: 'zarrar_promo_v1',
};

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>(() => readJson<CartItem[]>(STORAGE_KEYS.cart, []));
  const [wishlist, setWishlist] = useState<string[]>(() =>
    readJson<string[]>(STORAGE_KEYS.wishlist, [])
  );
  const [recentlyViewed, setRecentlyViewed] = useState<string[]>(() =>
    readJson<string[]>(STORAGE_KEYS.recent, [])
  );
  const [promoCode, setPromoCode] = useState<string>(() =>
    readJson<string>(STORAGE_KEYS.promo, '')
  );

  const [isCartOpen, setCartOpen] = useState(false);
  const [isSearchOpen, setSearchOpen] = useState(false);
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(wishlist));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [wishlist]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.recent, JSON.stringify(recentlyViewed));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [recentlyViewed]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.promo, JSON.stringify(promoCode));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [promoCode]);

  const addToCart = useCallback(
    (item: Omit<CartItem, 'key' | 'quantity'>, qty = 1, openDrawer = true) => {
      const safeQty = Math.max(1, Math.min(20, qty));
      const key = `${item.id}::${item.variant ?? 'default'}`;

      setCart((prev) => {
        const idx = prev.findIndex((entry) => entry.key === key);
        if (idx >= 0) {
          const updated = [...prev];
          updated[idx] = {
            ...updated[idx],
            quantity: Math.min(20, updated[idx].quantity + safeQty),
          };
          return updated;
        }
        return [...prev, { ...item, key, quantity: safeQty }];
      });

      toast.success(`Added to bag: ${item.name}`);
      if (openDrawer) {
        setCartOpen(true);
      }
    },
    []
  );

  const removeFromCart = useCallback((key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  }, []);

  const updateQuantity = useCallback((key: string, quantity: number) => {
    if (quantity <= 0) {
      setCart((prev) => prev.filter((item) => item.key !== key));
      return;
    }
    const clamped = Math.min(20, quantity);
    setCart((prev) =>
      prev.map((item) => (item.key === key ? { ...item, quantity: clamped } : item))
    );
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
    setPromoCode('');
  }, []);

  const toggleWishlist = useCallback((productId: string, productName?: string) => {
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      if (exists) {
        toast.info(productName ? `Removed from wishlist: ${productName}` : 'Removed from wishlist');
        return prev.filter((id) => id !== productId);
      }
      toast.success(productName ? `Saved to wishlist: ${productName}` : 'Saved to wishlist');
      return [productId, ...prev];
    });
  }, []);

  const isWishlisted = useCallback(
    (productId: string) => wishlist.includes(productId),
    [wishlist]
  );

  const recordRecentlyViewed = useCallback((productId: string) => {
    setRecentlyViewed((prev) => {
      const next = [productId, ...prev.filter((id) => id !== productId)].slice(0, 6);
      return next;
    });
  }, []);

  const applyPromoCode = useCallback((raw: string) => {
    const normalized = raw.trim().toUpperCase();
    if (!normalized) {
      return { ok: false, message: 'Enter a promo code to apply.' };
    }
    const match = SITE_CONFIG.promoCodes[normalized];
    if (!match) {
      return {
        ok: false,
        message: 'Code not recognized. Try WELCOME10 for the sample preview adjustment.',
      };
    }
    setPromoCode(normalized);
    return { ok: true, message: `${normalized} applied — ${match.label}.` };
  }, []);

  const removePromoCode = useCallback(() => {
    setPromoCode('');
  }, []);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const subtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cart]
  );

  const discountAmount = useMemo(() => {
    const match = promoCode ? SITE_CONFIG.promoCodes[promoCode] : undefined;
    if (!match || subtotal <= 0) return 0;
    return Math.round((subtotal * match.percent) / 100);
  }, [promoCode, subtotal]);

  const taxableSubtotal = Math.max(0, subtotal - discountAmount);

  const shippingFee = useMemo(() => {
    if (cart.length === 0) return 0;
    return taxableSubtotal >= SITE_CONFIG.freeShippingThreshold
      ? 0
      : SITE_CONFIG.standardShippingFee;
  }, [cart.length, taxableSubtotal]);

  const total = taxableSubtotal + shippingFee;

  const value = useMemo<StoreContextValue>(
    () => ({
      cart,
      wishlist,
      recentlyViewed,
      promoCode,
      isCartOpen,
      isSearchOpen,
      isMobileMenuOpen,
      setCartOpen,
      setSearchOpen,
      setMobileMenuOpen,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      toggleWishlist,
      isWishlisted,
      recordRecentlyViewed,
      applyPromoCode,
      removePromoCode,
      cartCount,
      subtotal,
      discountAmount,
      shippingFee,
      total,
    }),
    [
      cart,
      wishlist,
      recentlyViewed,
      promoCode,
      isCartOpen,
      isSearchOpen,
      isMobileMenuOpen,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      toggleWishlist,
      isWishlisted,
      recordRecentlyViewed,
      applyPromoCode,
      removePromoCode,
      cartCount,
      subtotal,
      discountAmount,
      shippingFee,
      total,
    ]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used inside StoreProvider');
  }
  return ctx;
}
