'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { ProductCardData } from '@/components/product/ProductCard';

export type CartItem = {
  product: ProductCardData;
  quantity: number;
};

type CartContextValue = {
  items: CartItem[];
  wishlist: ProductCardData[];
  itemCount: number;
  subtotal: number;
  isReady: boolean;
  storageIssue: string | null;
  addItem: (product: ProductCardData) => void;
  setQuantity: (productId: string, quantity: number) => void;
  removeItem: (productId: string) => void;
  clearCart: () => void;
  toggleWishlist: (product: ProductCardData) => void;
};

const STORAGE_KEY = 'lovyola-cart-v1';
const LEGACY_STORAGE_KEY = 'shop-horny-cart-v1';
const WISHLIST_STORAGE_KEY = 'lovyola-wishlist-v1';
const LEGACY_WISHLIST_STORAGE_KEY = 'shop-horny-wishlist-v1';
const CartContext = createContext<CartContextValue | null>(null);

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function isProduct(value: unknown): value is ProductCardData {
  if (!isRecord(value)) return false;

  const category = value.category;
  return (
    typeof value.id === 'string' &&
    typeof value.name === 'string' &&
    typeof value.slug === 'string' &&
    typeof value.price === 'number' &&
    Number.isFinite(value.price) &&
    typeof value.image === 'string' &&
    typeof value.isBestseller === 'boolean' &&
    (category === undefined ||
      (isRecord(category) && typeof category.name === 'string'))
  );
}

function parseCart(value: unknown): CartItem[] {
  if (!Array.isArray(value)) return [];

  return value.flatMap((entry): CartItem[] => {
    if (!isRecord(entry) || !isProduct(entry.product)) return [];
    if (
      typeof entry.quantity !== 'number' ||
      !Number.isInteger(entry.quantity) ||
      entry.quantity < 1
    ) {
      return [];
    }

    return [{ product: entry.product, quantity: entry.quantity }];
  });
}

function parseWishlist(value: unknown): ProductCardData[] {
  if (!Array.isArray(value)) return [];

  const products = value.filter(isProduct);
  return products.filter(
    (product, index) =>
      products.findIndex((candidate) => candidate.id === product.id) === index,
  );
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<ProductCardData[]>([]);
  const [isReady, setIsReady] = useState(false);
  const [storageIssue, setStorageIssue] = useState<string | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const savedCart =
          window.localStorage.getItem(STORAGE_KEY) ??
          window.localStorage.getItem(LEGACY_STORAGE_KEY);
        if (savedCart) setItems(parseCart(JSON.parse(savedCart) as unknown));
        const savedWishlist =
          window.localStorage.getItem(WISHLIST_STORAGE_KEY) ??
          window.localStorage.getItem(LEGACY_WISHLIST_STORAGE_KEY);
        if (savedWishlist) {
          setWishlist(parseWishlist(JSON.parse(savedWishlist) as unknown));
        }
      } catch (error) {
        console.error('Unable to restore the saved shopping cart.', error);
        setStorageIssue('سبد خرید در این مرورگر ذخیره نشد.');
      } finally {
        setIsReady(true);
      }
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!isReady) return;

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
      window.localStorage.setItem(
        WISHLIST_STORAGE_KEY,
        JSON.stringify(wishlist),
      );
      window.localStorage.removeItem(LEGACY_STORAGE_KEY);
      window.localStorage.removeItem(LEGACY_WISHLIST_STORAGE_KEY);
      if (storageIssue) {
        queueMicrotask(() => setStorageIssue(null));
      }
    } catch (error) {
      console.error('Unable to save the shopping cart.', error);
      queueMicrotask(() =>
        setStorageIssue(
          'ذخیره سبد خرید ممکن نیست؛ تنظیمات ذخیره‌سازی مرورگر را بررسی کنید.',
        ),
      );
    }
  }, [isReady, items, storageIssue, wishlist]);

  const addItem = useCallback((product: ProductCardData) => {
    setItems((current) => {
      const existing = current.find((item) => item.product.id === product.id);
      if (existing) {
        return current.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }

      return [...current, { product, quantity: 1 }];
    });
  }, []);

  const setQuantity = useCallback((productId: string, quantity: number) => {
    const safeQuantity = Math.max(1, Math.floor(quantity));
    setItems((current) =>
      current.map((item) =>
        item.product.id === productId
          ? { ...item, quantity: safeQuantity }
          : item,
      ),
    );
  }, []);

  const removeItem = useCallback((productId: string) => {
    setItems((current) =>
      current.filter((item) => item.product.id !== productId),
    );
  }, []);

  const clearCart = useCallback(() => setItems([]), []);
  const toggleWishlist = useCallback((product: ProductCardData) => {
    setWishlist((current) =>
      current.some((item) => item.id === product.id)
        ? current.filter((item) => item.id !== product.id)
        : [...current, product],
    );
  }, []);

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      wishlist,
      itemCount: items.reduce((total, item) => total + item.quantity, 0),
      subtotal: items.reduce(
        (total, item) => total + item.product.price * item.quantity,
        0,
      ),
      isReady,
      storageIssue,
      addItem,
      setQuantity,
      removeItem,
      clearCart,
      toggleWishlist,
    }),
    [
      addItem,
      clearCart,
      isReady,
      items,
      removeItem,
      setQuantity,
      storageIssue,
      toggleWishlist,
      wishlist,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const value = useContext(CartContext);
  if (!value) {
    throw new Error('useCart must be used within a CartProvider.');
  }
  return value;
}
