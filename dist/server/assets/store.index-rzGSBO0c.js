import { W as jsxRuntimeExports, r as reactExports } from "./server-CZXUEtxC.js";
import { L as Link, g as getAllProducts, a as categories } from "./router-dC7VY6_V.js";
import { l as logoSrc } from "./logo-w-BtkilLoS.js";
import { S as Star } from "./star-CbrfiSLL.js";
import { C as ChevronLeft } from "./chevron-left-vO6_xRba.js";
import { C as ChevronRight } from "./chevron-right-5ALV5AdB.js";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
function CategoryCard({ category, count }) {
  const Icon = category.icon;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Link,
    {
      to: "/store/$category",
      params: { category: category.id },
      className: "group block rounded-xl border border-white/10 bg-white/5 p-5 sm:p-6 backdrop-blur-sm transition-all duration-300 hover:bg-white/10 hover:border-white/20 hover:shadow-xl hover:-translate-y-1",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "mx-auto mb-3 flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110",
            style: { background: `color-mix(in oklab, ${category.color} 20%, transparent)` },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-6 w-6 sm:h-7 sm:w-7", style: { color: category.color } })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mb-1 text-center text-sm font-bold text-white", children: category.name }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mb-3 text-center text-[10px] leading-relaxed text-white/50 line-clamp-2", children: category.description }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "span",
          {
            className: "inline-block rounded-full px-3 py-0.5 text-[9px] tracking-wider text-white",
            style: { background: `color-mix(in oklab, ${category.color} 25%, transparent)` },
            children: [
              count,
              " منتج وخدمة"
            ]
          }
        ) })
      ]
    }
  );
}
function StoreHome() {
  const allProducts = getAllProducts();
  const carouselRef = reactExports.useRef(null);
  const scrollCarousel = (dir) => {
    if (!carouselRef.current) return;
    const amount = 196;
    carouselRef.current.scrollBy({
      left: dir === "left" ? -amount : amount,
      behavior: "smooth"
    });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 mx-auto max-w-6xl px-4 sm:px-5 py-8 sm:py-10", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-10 sm:mb-12 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto mb-4 flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-2xl bg-white/[0.04] backdrop-blur-sm", children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: logoSrc, alt: "نقاط تقاطع", className: "h-11 sm:h-14 object-contain" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "mb-2 text-xl sm:text-2xl md:text-3xl font-bold text-white", children: [
        "مرحباً بك في ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "gold-text", children: "متجر نقاط تقاطع" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mx-auto max-w-xl text-[11px] leading-relaxed text-white/40 px-2", children: "تصفح مجموعتنا المتكاملة من منتجات وخدمات الدعاية والإعلان والتسويق الرقمي والمقاولات وإدارة الأملاك — كل ما تحتاجه لتنمية أعمالك في مكان واحد" })
    ] }),
    allProducts.filter((p) => p.popular).length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-4 flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "h-3.5 w-3.5", style: {
          color: "var(--gold)"
        } }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] font-bold text-white/70", children: "الأكثر طلباً" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative group", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { ref: carouselRef, className: "flex gap-3 overflow-x-auto scrollbar-none pb-2 snap-x snap-mandatory -mx-4 px-4", children: allProducts.filter((p) => p.popular).map((p) => {
          const Icon = p.icon;
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/store/$category", params: {
            category: p.categoryId
          }, className: "snap-start shrink-0 w-44 rounded-xl border border-white/10 bg-white/5 p-4 transition-all hover:bg-white/10 hover:border-white/20", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg", style: {
                background: `color-mix(in oklab, var(--gold) 18%, transparent)`
              }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-4 w-4", style: {
                color: "var(--gold)"
              } }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "truncate text-[11px] font-bold text-white", children: p.name })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mb-2 text-[10px] leading-relaxed text-white/40 line-clamp-2", children: p.description }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "gold-text text-[10px] font-bold", children: p.price === 0 ? "حسب الاتفاق" : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              p.price.toLocaleString(),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: {
                fontFamily: '"Saudi Riyal"',
                fontSize: "14px"
              }, children: "﷼" })
            ] }) })
          ] }, p.id);
        }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => scrollCarousel("left"), className: "hidden sm:flex absolute left-1 top-1/2 -translate-y-1/2 z-10 h-9 w-9 items-center justify-center rounded-full bg-black/50 text-white/60 transition-all opacity-0 group-hover:opacity-100 hover:bg-black/70 hover:text-white/90", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "h-3.5 w-3.5" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => scrollCarousel("right"), className: "hidden sm:flex absolute right-1 top-1/2 -translate-y-1/2 z-10 h-9 w-9 items-center justify-center rounded-full bg-black/50 text-white/60 transition-all opacity-0 group-hover:opacity-100 hover:bg-black/70 hover:text-white/90", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "h-3.5 w-3.5" }) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-4 sm:gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5", children: categories.map((cat, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "card-enter", style: {
      animationDelay: `${idx * 80}ms`
    }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(CategoryCard, { category: cat, count: allProducts.filter((p) => p.categoryId === cat.id).length }) }, cat.id)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-10 sm:mt-12 grid grid-cols-3 gap-3 rounded-xl border border-white/5 bg-white/[0.02] px-4 sm:px-6 py-4 sm:py-5 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-lg sm:text-xl font-bold gold-text", children: [
          allProducts.length,
          "+"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] tracking-wider text-white/30", children: "منتج وخدمة" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-lg sm:text-xl font-bold gold-text", children: categories.length }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] tracking-wider text-white/30", children: "أقسام رئيسية" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-lg sm:text-xl font-bold gold-text", children: "24/7" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] tracking-wider text-white/30", children: "دعم متواصل" })
      ] })
    ] })
  ] });
}
export {
  StoreHome as component
};
