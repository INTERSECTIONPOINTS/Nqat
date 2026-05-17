import { W as jsxRuntimeExports, a3 as notFound, r as reactExports } from "./server-CZXUEtxC.js";
import { c as createLucideIcon, h as ShoppingCart, i as Route, a as categories, L as Link, j as getProductsByCategory } from "./router-dC7VY6_V.js";
import { u as useCart, S as Share2, a as CircleCheckBig } from "./cart-context-BF67enaY.js";
import { u as useToast, X } from "./Toast-Nrs-Fgi9.js";
import { S as Star } from "./star-CbrfiSLL.js";
import { C as ChevronDown } from "./chevron-down-CqUlZC_N.js";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
const __iconNode = [
  ["path", { d: "m21 16-4 4-4-4", key: "f6ql7i" }],
  ["path", { d: "M17 20V4", key: "1ejh1v" }],
  ["path", { d: "m3 8 4-4 4 4", key: "11wl7u" }],
  ["path", { d: "M7 4v16", key: "1glfcx" }]
];
const ArrowUpDown = createLucideIcon("arrow-up-down", __iconNode);
function ProductCard({ product, categoryId, onQuickView }) {
  const { addItem } = useCart();
  const { showToast } = useToast();
  const Icon = product.icon;
  const handleAdd = (e) => {
    e.stopPropagation();
    addItem(product);
    showToast(product);
    navigator.vibrate?.(10);
  };
  const handleShare = (e) => {
    e.stopPropagation();
    const text = `*${product.name}*
${product.description}

السعر: ${product.price === 0 ? "حسب الاتفاق" : product.price.toLocaleString() + " ﷼"}

من متجر نقاط تقاطع`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank");
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "group relative rounded-xl border border-white/10 bg-white/5 p-4 sm:p-5 transition-shadow duration-300 hover:bg-white/10 hover:border-white/20 hover:shadow-xl cursor-pointer active:scale-[0.98]",
      style: { touchAction: "manipulation", WebkitTapHighlightColor: "transparent" },
      onClick: () => onQuickView?.(product),
      children: [
        product.popular && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute -top-2 -left-2 z-10 flex items-center gap-1 rounded-full bg-gradient-to-r from-amber-500 to-yellow-400 px-2.5 py-0.5 text-[8px] font-bold text-navy shadow-lg", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "h-2.5 w-2.5 fill-navy" }),
          "الأكثر طلباً"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-3 flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "flex h-11 w-11 shrink-0 items-center justify-center rounded-lg transition-transform group-hover:scale-110",
              style: { background: `color-mix(in oklab, var(--gold) 18%, transparent)` },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-5 w-5", style: { color: "var(--gold)" } })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-w-0 flex-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-bold text-white", children: product.name }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mb-3 text-[10px] leading-relaxed text-white/50 line-clamp-2", children: product.description }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-3 flex flex-wrap gap-1", children: product.features.slice(0, 3).map((f) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "rounded-full bg-white/5 px-2 py-0.5 text-[8px] text-white/40", children: f }, f)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between border-t border-white/5 pt-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-bold gold-text", children: product.price === 0 ? "حسب الاتفاق" : /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-0.5", children: [
            product.price.toLocaleString(),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: "mr-0.5 text-sm",
                style: { fontFamily: "'Saudi Riyal', 'DIN Next LT Arabic', sans-serif" },
                children: "﷼"
              }
            )
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                onClick: handleShare,
                className: "flex items-center justify-center rounded-lg border border-white/10 px-2.5 py-2.5 sm:py-1.5 text-white/30 transition-all hover:bg-white/10 hover:text-white/60",
                title: "مشاركة عبر واتساب",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Share2, { className: "h-3 w-3" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                onClick: handleAdd,
                className: "flex items-center justify-center gap-1.5 rounded-lg border border-white/10 px-4 py-2.5 sm:py-1.5 text-[10px] text-white/70 transition-all active:scale-[0.96] hover:bg-white/10 hover:text-white min-w-[80px]",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingCart, { className: "h-3.5 w-3.5" }),
                  "أضف للسلة"
                ]
              }
            )
          ] })
        ] })
      ]
    }
  );
}
function QuickView({ product, onClose }) {
  const { addItem } = useCart();
  const { showToast } = useToast();
  if (!product) return null;
  const Icon = product.icon;
  product.images && product.images.length > 0;
  const handleAdd = () => {
    addItem(product);
    showToast(product);
    navigator.vibrate?.(10);
  };
  const handleShare = () => {
    const text = `*${product.name}*
${product.description}

السعر: ${product.price === 0 ? "حسب الاتفاق" : product.price.toLocaleString() + " ﷼"}

من متجر نقاط تقاطع`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank");
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 z-50 bg-black/70 sm:backdrop-blur-sm", onClick: onClose }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "fixed inset-x-4 top-1/2 -translate-y-1/2 max-h-[85vh] sm:inset-auto sm:top-1/2 sm:left-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2 sm:w-full sm:max-w-lg z-50 overflow-y-auto scrollbar-none rounded-2xl border border-white/10 bg-gradient-to-b from-[#0a1628] to-[#0d1f3c] shadow-2xl",
        dir: "rtl",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative p-6 sm:p-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              onClick: onClose,
              className: "absolute top-4 left-4 flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-white/40 hover:text-white transition-colors",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-4 w-4" })
            }
          ),
          product.popular && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "mb-4 inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-amber-500 to-yellow-400 px-3 py-0.5 text-[9px] font-bold text-navy", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "h-2.5 w-2.5" }),
            "الأكثر طلباً"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 flex flex-col items-center text-center sm:flex-row sm:text-right sm:items-start gap-5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl",
                style: { background: `color-mix(in oklab, var(--gold) 18%, transparent)` },
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-10 w-10", style: { color: "var(--gold)" } })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-lg font-bold text-white", children: product.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-[11px] leading-relaxed text-white/50", children: product.description })
            ] })
          ] }),
          product.features.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mb-2 text-[10px] font-bold tracking-wider text-white/40", children: "المميزات" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-1.5", children: product.features.map((f) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: "rounded-full border border-white/5 bg-white/[0.03] px-3 py-1 text-[9px] text-white/50",
                children: f
              },
              f
            )) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 flex items-center justify-between border-t border-white/5 pt-5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  onClick: handleShare,
                  className: "flex items-center justify-center rounded-lg border border-white/10 px-3 py-3 text-white/30 transition-all hover:bg-white/10 hover:text-white/60",
                  title: "مشاركة عبر واتساب",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Share2, { className: "h-4 w-4" })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-lg font-bold gold-text", children: product.price === 0 ? "حسب الاتفاق" : /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1", children: [
                product.price.toLocaleString(),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: "mr-0.5 text-lg",
                    style: { fontFamily: "'Saudi Riyal', 'DIN Next LT Arabic', sans-serif" },
                    children: "﷼"
                  }
                )
              ] }) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                onClick: handleAdd,
                className: "flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-bold text-navy transition-all active:scale-[0.97] hover:opacity-90",
                style: { background: "var(--gradient-gold)" },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingCart, { className: "h-4 w-4" }),
                  "أضف للسلة"
                ]
              }
            )
          ] })
        ] })
      }
    )
  ] });
}
function CategoryPage() {
  const {
    category
  } = Route.useParams();
  const cat = categories.find((c) => c.id === category);
  if (!cat) throw notFound();
  const [quickViewProduct, setQuickViewProduct] = reactExports.useState(null);
  const [sortBy, setSortBy] = reactExports.useState("default");
  const [sortOpen, setSortOpen] = reactExports.useState(false);
  const sortRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    const handle = (e) => {
      if (sortRef.current && !sortRef.current.contains(e.target)) setSortOpen(false);
    };
    document.addEventListener("mousedown", handle);
    return () => document.removeEventListener("mousedown", handle);
  }, []);
  const products = getProductsByCategory(category);
  const CatIcon = cat.icon;
  reactExports.useEffect(() => {
    window.scrollTo(0, 0);
  }, [category]);
  const sorted = reactExports.useMemo(() => {
    const list = [...products];
    if (sortBy === "price-asc") list.sort((a, b) => (a.price || 999999) - (b.price || 999999));
    else if (sortBy === "price-desc") list.sort((a, b) => (b.price || 0) - (a.price || 0));
    else list.sort((a, b) => a.popular === b.popular ? 0 : a.popular ? -1 : 1);
    return list;
  }, [products, sortBy]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 mx-auto max-w-6xl px-5 py-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "sticky top-0 z-10 mb-6 -mx-5 px-5 py-3 flex items-center gap-2 text-[10px] text-white/30 bg-[#0a1628]/80 backdrop-blur-md", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/store", className: "hover:text-white/60 transition-colors", children: "المتجر" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "/" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white/60", children: cat.name })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-8 flex items-center gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-14 w-14 items-center justify-center rounded-xl", style: {
        background: `color-mix(in oklab, ${cat.color} 20%, transparent)`
      }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(CatIcon, { className: "h-6 w-6", style: {
        color: cat.color
      } }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl font-bold text-white", children: cat.name }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-0.5 text-[10px] text-white/40", children: cat.description })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-5 flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[10px] text-white/30", children: [
        sorted.length,
        " منتج"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { ref: sortRef, className: "relative", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setSortOpen((v) => !v), className: "flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-[10px] text-white/50 transition-all hover:bg-white/10 hover:text-white/70", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowUpDown, { className: "h-3 w-3" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: sortBy === "default" ? "الأكثر طلباً" : sortBy === "price-asc" ? "السعر: الأقل" : "السعر: الأعلى" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: `h-3 w-3 transition-transform ${sortOpen ? "rotate-180" : ""}` })
        ] }),
        sortOpen && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-full left-0 mt-1 w-28 rounded-xl border border-white/10 bg-[#0a1628]/95 backdrop-blur-md shadow-2xl overflow-hidden z-50", children: [{
          value: "default",
          label: "الأكثر طلباً"
        }, {
          value: "price-asc",
          label: "السعر: الأقل"
        }, {
          value: "price-desc",
          label: "السعر: الأعلى"
        }].map((opt) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => {
          setSortBy(opt.value);
          setSortOpen(false);
        }, className: `w-full text-right px-2.5 py-2 text-[10px] transition-all hover:bg-white/5 active:bg-white/10 ${sortBy === opt.value ? "gold-text font-bold" : "text-white/50 hover:text-white/70"}`, children: opt.label }, opt.value)) })
      ] })
    ] }),
    sorted.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-12 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/40", children: "لا توجد منتجات في هذا القسم حالياً" }) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-3", children: sorted.map((product, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "card-enter", style: {
      animationDelay: `${idx * 60}ms`
    }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(ProductCard, { product, categoryId: category, onQuickView: setQuickViewProduct }) }, product.id)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(QuickView, { product: quickViewProduct, onClose: () => setQuickViewProduct(null) })
  ] });
}
export {
  CategoryPage as component
};
