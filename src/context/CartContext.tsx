import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { PRODUCTS } from '../data/catalog';
import { CartItem, Product, SizeOption } from '../types';

const CART_STORAGE_KEY = 'nova_street_cart_v2';

interface CartContextValue {
  items: CartItem[];
  totalCount: number;
  subtotal: number;
  addToCart: (product: Product, color: string, size: SizeOption) => void;
  updateQty: (productId: string, color: string, size: SizeOption, delta: number) => void;
  removeItem: (productId: string, color: string, size: SizeOption) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

function syncCartItems(items: CartItem[]): CartItem[] {
  return items
    .filter((item) => item && typeof item.productId === 'string' && item.quantity > 0)
    .map((item) => {
      const product = PRODUCTS.find((p) => p.id === item.productId);
      if (!product) return item;
      const variant =
        product.variants.find((v) => v.name === item.color) ?? product.variants[0];
      return {
        ...item,
        name: product.name,
        price: product.price,
        color: variant.name,
        image: variant.image,
      };
    });
}

function loadInitialCart(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return syncCartItems(parsed);
      }
    }
  } catch {
    // Ignore storage read errors
  }
  return [];
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => loadInitialCart());

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage write errors
    }
  }, [items]);

  useEffect(() => {
    const handleStorage = (e: StorageEvent) => {
      if (e.key === CART_STORAGE_KEY) {
        if (!e.newValue) {
          setItems([]);
          return;
        }
        try {
          const parsed = JSON.parse(e.newValue);
          if (Array.isArray(parsed)) {
            setItems(syncCartImagesSafe(parsed));
          }
        } catch {
          // Ignore malformed storage payload
        }
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const addToCart = (product: Product, color: string, size: SizeOption) => {
    const variant = product.variants.find((v) => v.name === color) ?? product.variants[0];
    setItems((prev) => {
      const idx = prev.findIndex(
        (item) =>
          item.productId === product.id &&
          item.color === variant.name &&
          item.size === size
      );
      if (idx !== -1) {
        return prev.map((item, i) =>
          i === idx ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [
        ...prev,
        {
          productId: product.id,
          name: product.name,
          price: product.price,
          color: variant.name,
          size,
          image: variant.image,
          quantity: 1,
        },
      ];
    });
  };

  const updateQty = (
    productId: string,
    color: string,
    size: SizeOption,
    delta: number
  ) => {
    setItems((prev) =>
      prev.map((item) => {
        if (item.productId === productId && item.color === color && item.size === size) {
          const nextQty = Math.max(1, item.quantity + delta);
          return { ...item, quantity: nextQty };
        }
        return item;
      })
    );
  };

  const removeItem = (productId: string, color: string, size: SizeOption) => {
    setItems((prev) =>
      prev.filter(
        (item) =>
          !(item.productId === productId && item.color === color && item.size === size)
      )
    );
  };

  const clearCart = () => {
    setItems([]);
  };

  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        totalCount,
        subtotal,
        addToCart,
        updateQty,
        removeItem,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

function syncCartImagesSafe(items: CartItem[]): CartItem[] {
  return syncCartItems(items);
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return ctx;
}
