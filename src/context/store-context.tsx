'use client';

import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import type { Product } from '@/data/catalog';
import { useCatalog } from '@/context/catalog-context';

export interface CustomerReview {
  id: string;
  productCode: string;
  author: string;
  orderRef?: string;
  rating: 1 | 2 | 3 | 4 | 5;
  title: string;
  body: string;
  photoDataUrl?: string;
  verifiedBuyer: boolean;
  status: 'pending_moderation';
  createdAt: string;
}

interface PersistedState {
  cart: Record<string, number>;
  cartNote: string;
  shortlist: string[];
  shortlistQty: Record<string, number>;
  recentCodes: string[];
  reviewsByCode: Record<string, CustomerReview[]>;
}

const STORAGE_KEY = 'abs_store_v2';
const EMPTY_PERSISTED: PersistedState = {
  cart: {},
  cartNote: '',
  shortlist: [],
  shortlistQty: {},
  recentCodes: [],
  reviewsByCode: {},
};

let cachedRaw: string | null | undefined;
let cachedParsed: PersistedState = EMPTY_PERSISTED;
const listeners = new Set<() => void>();

function readSnapshot(): PersistedState {
  if (typeof window === 'undefined') return EMPTY_PERSISTED;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) return cachedParsed;
    cachedRaw = raw;
    if (!raw) {
      cachedParsed = EMPTY_PERSISTED;
      return cachedParsed;
    }
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    cachedParsed = {
      cart: parsed.cart && typeof parsed.cart === 'object' ? parsed.cart : {},
      cartNote: typeof parsed.cartNote === 'string' ? parsed.cartNote : '',
      shortlist: Array.isArray(parsed.shortlist) ? parsed.shortlist : [],
      shortlistQty: parsed.shortlistQty && typeof parsed.shortlistQty === 'object' ? parsed.shortlistQty : {},
      recentCodes: Array.isArray(parsed.recentCodes) ? parsed.recentCodes : [],
      reviewsByCode: parsed.reviewsByCode && typeof parsed.reviewsByCode === 'object' ? parsed.reviewsByCode : {},
    };
    return cachedParsed;
  } catch {
    return EMPTY_PERSISTED;
  }
}

function writeSnapshot(updater: (prev: PersistedState) => PersistedState) {
  const next = updater(readSnapshot());
  const raw = JSON.stringify(next);
  cachedRaw = raw;
  cachedParsed = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, raw);
  } catch {
    // Ignore storage quota errors
  }
  listeners.forEach((cb) => cb());
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) cb();
  };
  window.addEventListener('storage', onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener('storage', onStorage);
  };
}

interface StoreContextValue {
  cart: Record<string, number>;
  cartItems: Array<{ product: Product; qty: number }>;
  cartCount: number;
  cartSubtotalPkr: number;
  cartNote: string;
  setCartNote: (note: string) => void;
  addToCart: (code: string, qty?: number) => void;
  setCartQty: (code: string, qty: number) => void;
  removeFromCart: (code: string) => void;
  clearCart: () => void;
  shortlist: string[];
  shortlistItems: Array<{ product: Product; qty: number }>;
  isShortlisted: (code: string) => boolean;
  toggleShortlist: (code: string) => void;
  setShortlistQty: (code: string, qty: number) => void;
  recentProducts: Product[];
  recordRecentProduct: (code: string) => void;
  getReviewsForProduct: (code: string) => CustomerReview[];
  submitReview: (input: Omit<CustomerReview, 'id' | 'status' | 'createdAt' | 'verifiedBuyer'>) => CustomerReview;
  activeDrawer: 'cart' | 'shortlist' | 'pickup' | null;
  pickupProduct: Product | null;
  openDrawer: (drawer: 'cart' | 'shortlist') => void;
  openPickupDrawer: (code?: string) => void;
  closeDrawer: () => void;
  quickViewProduct: Product | null;
  openQuickView: (code: string) => void;
  closeQuickView: () => void;
  stickyBarVisible: boolean;
  setStickyBarVisible: (visible: boolean) => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const catalog = useCatalog();
  const productByCode = useMemo(() => new Map<string, Product>(catalog.map((p) => [p.code, p])), [catalog]);
  const persisted = useSyncExternalStore(subscribe, readSnapshot, () => EMPTY_PERSISTED);

  const [activeDrawer, setActiveDrawer] = useState<'cart' | 'shortlist' | 'pickup' | null>(null);
  const [pickupCode, setPickupCode] = useState<string | null>(null);
  const [quickViewCode, setQuickViewCode] = useState<string | null>(null);
  const [stickyBarVisible, setStickyBarVisible] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveDrawer(null);
        setQuickViewCode(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToastMessage(null), 2800);
  }, []);

  const setCartNote = useCallback((note: string) => {
    writeSnapshot((prev) => ({ ...prev, cartNote: note }));
  }, []);

  const addToCart = useCallback(
    (code: string, qty = 1) => {
      const p = productByCode.get(code);
      if (!p || (p.mode !== 'retail' && p.mode !== 'sale')) return;
      writeSnapshot((prev) => ({
        ...prev,
        cart: { ...prev.cart, [code]: (prev.cart[code] ?? 0) + Math.max(1, qty) },
      }));
      setQuickViewCode(null);
      setActiveDrawer('cart');
      showToast(`Added ${p.brand} ${p.model} to Cart`);
    },
    [productByCode, showToast]
  );

  const setCartQty = useCallback((code: string, qty: number) => {
    writeSnapshot((prev) => {
      const next = { ...prev.cart };
      if (qty <= 0) delete next[code];
      else next[code] = qty;
      return { ...prev, cart: next };
    });
  }, []);

  const removeFromCart = useCallback((code: string) => {
    writeSnapshot((prev) => {
      const next = { ...prev.cart };
      delete next[code];
      return { ...prev, cart: next };
    });
  }, []);

  const clearCart = useCallback(() => {
    writeSnapshot((prev) => ({ ...prev, cart: {} }));
  }, []);

  const toggleShortlist = useCallback(
    (code: string) => {
      const p = productByCode.get(code);
      let added = false;
      writeSnapshot((prev) => {
        const exists = prev.shortlist.includes(code);
        added = !exists;
        const nextQty = { ...prev.shortlistQty };
        if (exists) delete nextQty[code];
        else if (!nextQty[code]) nextQty[code] = 1;
        return {
          ...prev,
          shortlist: exists ? prev.shortlist.filter((c) => c !== code) : [...prev.shortlist, code],
          shortlistQty: nextQty,
        };
      });
      if (p) {
        showToast(added ? `Saved ${p.brand} ${p.model} to Shortlist` : `Removed ${p.model} from Shortlist`);
      }
    },
    [productByCode, showToast]
  );

  const setShortlistQty = useCallback((code: string, qty: number) => {
    writeSnapshot((prev) => {
      if (qty <= 0) {
        const nextQty = { ...prev.shortlistQty };
        delete nextQty[code];
        return {
          ...prev,
          shortlist: prev.shortlist.filter((c) => c !== code),
          shortlistQty: nextQty,
        };
      }
      return {
        ...prev,
        shortlistQty: { ...prev.shortlistQty, [code]: qty },
      };
    });
  }, []);

  const isShortlisted = useCallback(
    (code: string) => persisted.shortlist.includes(code),
    [persisted.shortlist]
  );

  const recordRecentProduct = useCallback((code: string) => {
    if (!productByCode.has(code)) return;
    writeSnapshot((prev) => {
      if (prev.recentCodes[0] === code) return prev;
      const next = [code, ...prev.recentCodes.filter((c) => c !== code)].slice(0, 6);
      return { ...prev, recentCodes: next };
    });
  }, [productByCode]);

  const getReviewsForProduct = useCallback(
    (code: string) => persisted.reviewsByCode[code] ?? [],
    [persisted.reviewsByCode]
  );

  const submitReview = useCallback(
    (input: Omit<CustomerReview, 'id' | 'status' | 'createdAt' | 'verifiedBuyer'>): CustomerReview => {
      const review: CustomerReview = {
        ...input,
        id: `rev_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        verifiedBuyer: Boolean(input.orderRef && input.orderRef.trim().toUpperCase().startsWith('ABS-')),
        status: 'pending_moderation',
        createdAt: new Date().toISOString(),
      };
      writeSnapshot((prev) => ({
        ...prev,
        reviewsByCode: {
          ...prev.reviewsByCode,
          [input.productCode]: [review, ...(prev.reviewsByCode[input.productCode] ?? [])],
        },
      }));
      showToast('Review submitted — pending owner approval');
      return review;
    },
    [showToast]
  );

  const cartItems = useMemo(() => {
    const items: Array<{ product: Product; qty: number }> = [];
    for (const [code, qty] of Object.entries(persisted.cart)) {
      const product = productByCode.get(code);
      if (product && qty > 0) items.push({ product, qty });
    }
    return items;
  }, [persisted.cart, productByCode]);

  const cartCount = useMemo(() => cartItems.reduce((sum, item) => sum + item.qty, 0), [cartItems]);
  const cartSubtotalPkr = useMemo(
    () => cartItems.reduce((sum, item) => sum + (item.product.pricePkr ?? 0) * item.qty, 0),
    [cartItems]
  );

  const shortlistItems = useMemo(
    () =>
      persisted.shortlist
        .map((code) => {
          const product = productByCode.get(code);
          if (!product) return null;
          return { product, qty: Math.max(1, persisted.shortlistQty[code] ?? 1) };
        })
        .filter((x): x is { product: Product; qty: number } => Boolean(x)),
    [persisted.shortlist, persisted.shortlistQty, productByCode]
  );

  const recentProducts = useMemo(
    () => persisted.recentCodes.map((c) => productByCode.get(c)).filter((p): p is Product => Boolean(p)),
    [persisted.recentCodes, productByCode]
  );

  const quickViewProduct = useMemo(
    () => (quickViewCode ? productByCode.get(quickViewCode) ?? null : null),
    [quickViewCode, productByCode]
  );

  const pickupProduct = useMemo(
    () => (pickupCode ? productByCode.get(pickupCode) ?? null : null),
    [pickupCode, productByCode]
  );

  const value: StoreContextValue = {
    cart: persisted.cart,
    cartItems,
    cartCount,
    cartSubtotalPkr,
    cartNote: persisted.cartNote,
    setCartNote,
    addToCart,
    setCartQty,
    removeFromCart,
    clearCart,
    shortlist: persisted.shortlist,
    shortlistItems,
    isShortlisted,
    toggleShortlist,
    setShortlistQty,
    recentProducts,
    recordRecentProduct,
    getReviewsForProduct,
    submitReview,
    activeDrawer,
    pickupProduct,
    openDrawer: (d) => {
      setQuickViewCode(null);
      setActiveDrawer(d);
    },
    openPickupDrawer: (code) => {
      setQuickViewCode(null);
      setPickupCode(code ?? null);
      setActiveDrawer('pickup');
    },
    closeDrawer: () => setActiveDrawer(null),
    quickViewProduct,
    openQuickView: (code) => {
      setActiveDrawer(null);
      setQuickViewCode(code);
    },
    closeQuickView: () => setQuickViewCode(null),
    stickyBarVisible,
    setStickyBarVisible,
    toastMessage,
    showToast,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
