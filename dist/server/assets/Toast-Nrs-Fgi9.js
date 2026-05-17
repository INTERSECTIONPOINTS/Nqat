import { c as createLucideIcon } from "./router-dC7VY6_V.js";
import { r as reactExports, W as jsxRuntimeExports } from "./server-CZXUEtxC.js";
import { a as CircleCheckBig } from "./cart-context-BF67enaY.js";
const __iconNode = [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
];
const X = createLucideIcon("x", __iconNode);
const ToastContext = reactExports.createContext(null);
function useToast() {
  const ctx = reactExports.useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used within ToastProvider");
  return ctx;
}
function ToastProvider({ children }) {
  const [toasts, setToasts] = reactExports.useState([]);
  const showToast = reactExports.useCallback((product) => {
    const id = Date.now();
    setToasts((prev) => [...prev.slice(-2), { product, id }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 2300);
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(ToastContext.Provider, { value: { showToast }, children: [
    children,
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed bottom-6 left-1/2 -translate-x-1/2 z-[100] flex flex-col gap-2 items-center pointer-events-none", children: toasts.map((t) => {
      const Icon = t.product.icon;
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex items-center gap-3 rounded-xl border border-white/10 bg-[#0a1628]/95 backdrop-blur-md px-5 py-3 shadow-2xl pointer-events-auto animate-slide-up",
          style: { color: "var(--ivory)" },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "h-4 w-4 shrink-0", style: { color: "var(--gold)" } }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg",
                style: { background: `color-mix(in oklab, var(--gold) 18%, transparent)` },
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-4 w-4", style: { color: "var(--gold)" } })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-[11px] leading-tight", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-bold text-white", children: t.product.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mr-1.5 text-white/60", children: "تمت الإضافة ✓" })
            ] })
          ]
        },
        t.id
      );
    }) })
  ] });
}
export {
  ToastProvider as T,
  X,
  useToast as u
};
