import { c as createLucideIcon, g as getAllProducts } from "./router-dC7VY6_V.js";
import { r as reactExports, W as jsxRuntimeExports } from "./server-CZXUEtxC.js";
const __iconNode$1 = [
  ["path", { d: "M21.801 10A10 10 0 1 1 17 3.335", key: "yps3ct" }],
  ["path", { d: "m9 11 3 3L22 4", key: "1pflzl" }]
];
const CircleCheckBig = createLucideIcon("circle-check-big", __iconNode$1);
const __iconNode = [
  ["circle", { cx: "18", cy: "5", r: "3", key: "gq8acd" }],
  ["circle", { cx: "6", cy: "12", r: "3", key: "w7nqdw" }],
  ["circle", { cx: "18", cy: "19", r: "3", key: "1xt0gg" }],
  ["line", { x1: "8.59", x2: "15.42", y1: "13.51", y2: "17.49", key: "47mynk" }],
  ["line", { x1: "15.41", x2: "8.59", y1: "6.51", y2: "10.49", key: "1n3mei" }]
];
const Share2 = createLucideIcon("share-2", __iconNode);
const STORAGE_KEY = "nqat-cart";
function loadCart() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const stored = JSON.parse(raw);
    const all = getAllProducts();
    return stored.map((s) => {
      const product = all.find((p) => p.id === s.productId);
      return product ? { product, quantity: s.quantity } : null;
    }).filter((x) => x !== null);
  } catch {
    return [];
  }
}
function saveCart(items) {
  try {
    const stored = items.map((i) => ({
      productId: i.product.id,
      quantity: i.quantity
    }));
    localStorage.setItem(STORAGE_KEY, JSON.stringify(stored));
  } catch {
  }
}
const CartContext = reactExports.createContext(null);
function CartProvider({ children }) {
  const [items, setItems] = reactExports.useState(loadCart);
  reactExports.useEffect(() => {
    saveCart(items);
  }, [items]);
  const addItem = reactExports.useCallback((product, qty = 1) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.product.id === product.id);
      if (existing) {
        return prev.map(
          (i) => i.product.id === product.id ? { ...i, quantity: i.quantity + qty } : i
        );
      }
      return [...prev, { product, quantity: qty }];
    });
  }, []);
  const removeItem = reactExports.useCallback((productId) => {
    setItems((prev) => prev.filter((i) => i.product.id !== productId));
  }, []);
  const updateQuantity = reactExports.useCallback((productId, qty) => {
    if (qty <= 0) {
      setItems((prev) => prev.filter((i) => i.product.id !== productId));
      return;
    }
    setItems((prev) => prev.map((i) => i.product.id === productId ? { ...i, quantity: qty } : i));
  }, []);
  const clearCart = reactExports.useCallback(() => setItems([]), []);
  const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);
  const totalPrice = items.reduce((sum, i) => sum + i.product.price * i.quantity, 0);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    CartContext.Provider,
    {
      value: { items, addItem, removeItem, updateQuantity, clearCart, totalItems, totalPrice },
      children
    }
  );
}
function useCart() {
  const ctx = reactExports.useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
export {
  CartProvider as C,
  Share2 as S,
  CircleCheckBig as a,
  useCart as u
};
