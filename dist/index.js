"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.ts
var index_exports = {};
__export(index_exports, {
  Button: () => Button,
  ProductAttributes: () => ProductAttributes,
  ProductCard: () => ProductCard,
  ProductGallery: () => ProductGallery,
  ProductInfo: () => ProductInfo,
  SizeChart: () => SizeChart
});
module.exports = __toCommonJS(index_exports);

// src/components/ProductCard/ProductCard.tsx
var import_react3 = require("react");

// src/components/ProductGallery/ProductGallery.tsx
var import_react = require("react");
var import_jsx_runtime = require("react/jsx-runtime");
var ProductGallery = ({ images, productName }) => {
  const [currentIndex, setCurrentIndex] = (0, import_react.useState)(0);
  if (!images || images.length === 0) {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-full h-96 bg-gray-200 flex items-center justify-center text-gray-500", children: "No Image" });
  }
  const nextImage = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };
  const prevImage = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative w-full aspect-[3/4] overflow-hidden bg-gray-100 rounded-lg", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      "img",
      {
        src: images[currentIndex],
        alt: `${productName} - View ${currentIndex + 1}`,
        className: "w-full h-full object-cover object-center"
      }
    ),
    images.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "button",
        {
          onClick: prevImage,
          className: "absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 p-2 rounded-full shadow-md hover:bg-white transition-colors",
          "aria-label": "Previous image",
          children: "\u2190"
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "button",
        {
          onClick: nextImage,
          className: "absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 p-2 rounded-full shadow-md hover:bg-white transition-colors",
          "aria-label": "Next image",
          children: "\u2192"
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute bottom-4 left-0 right-0 flex justify-center gap-2", children: images.map((_, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "button",
        {
          onClick: () => setCurrentIndex(idx),
          className: `w-2 h-2 rounded-full transition-all ${idx === currentIndex ? "bg-black w-4" : "bg-gray-400"}`,
          "aria-label": `Go to image ${idx + 1}`
        },
        idx
      )) })
    ] })
  ] });
};

// src/components/ProductInfo/ProductInfo.tsx
var import_jsx_runtime2 = require("react/jsx-runtime");
var ProductInfo = ({ product }) => {
  const { name, brand, price, discountPrice, currency, rating, reviewCount } = product;
  const formatPrice = (amount) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency
    }).format(amount);
  };
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "space-y-2 mt-4", children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "flex justify-between items-start", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h2", { className: "text-sm font-medium text-gray-500 uppercase tracking-wide", children: brand }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h1", { className: "text-2xl font-bold text-gray-900 mt-1", children: name })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "flex items-center gap-1 bg-gray-100 px-2 py-1 rounded-md", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "text-yellow-500", children: "\u2605" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "text-sm font-medium", children: rating }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "text-xs text-gray-500", children: [
          "(",
          reviewCount,
          ")"
        ] })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "flex items-baseline gap-3 mt-2", children: discountPrice ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "text-xl font-bold text-red-600", children: formatPrice(discountPrice) }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "text-lg text-gray-400 line-through", children: formatPrice(price) }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "text-sm font-medium text-green-600 bg-green-50 px-2 py-0.5 rounded", children: [
        Math.round((price - discountPrice) / price * 100),
        "% OFF"
      ] })
    ] }) : /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "text-xl font-bold text-gray-900", children: formatPrice(price) }) })
  ] });
};

// src/components/ProductAttributes/ProductAttributes.tsx
var import_react2 = require("react");

// src/components/SizeChart/SizeChart.tsx
var import_jsx_runtime3 = require("react/jsx-runtime");
var SizeChart = ({ isOpen, onClose, unit = "in" }) => {
  if (!isOpen) return null;
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "bg-white w-full max-w-sm rounded-lg p-6 relative animate-in fade-in zoom-in duration-200", children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
      "button",
      {
        onClick: onClose,
        className: "absolute top-4 right-4 text-gray-400 hover:text-black",
        "aria-label": "Close Size Chart",
        children: "\u2715"
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("h2", { className: "text-xl font-bold mb-4", children: "Size Guide" }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("p", { className: "text-sm text-gray-500 mb-4", children: [
      "All measurements are in ",
      unit === "in" ? "inches" : "centimeters",
      "."
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "overflow-x-auto", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("table", { className: "w-full text-sm text-center", children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("tr", { className: "border-b border-gray-200", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("th", { className: "py-2 text-left", children: "Size" }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("th", { className: "py-2", children: "Chest" }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("th", { className: "py-2", children: "Length" }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("th", { className: "py-2", children: "Shoulder" })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("tbody", { className: "divide-y divide-gray-100", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("tr", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("td", { className: "py-3 font-medium text-left", children: "S" }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("td", { className: "py-3", children: "36-38" }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("td", { className: "py-3", children: "27" }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("td", { className: "py-3", children: "17" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("tr", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("td", { className: "py-3 font-medium text-left", children: "M" }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("td", { className: "py-3", children: "38-40" }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("td", { className: "py-3", children: "28" }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("td", { className: "py-3", children: "18" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("tr", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("td", { className: "py-3 font-medium text-left", children: "L" }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("td", { className: "py-3", children: "40-42" }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("td", { className: "py-3", children: "29" }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("td", { className: "py-3", children: "19" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("tr", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("td", { className: "py-3 font-medium text-left", children: "XL" }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("td", { className: "py-3", children: "42-44" }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("td", { className: "py-3", children: "30" }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("td", { className: "py-3", children: "20" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("tr", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("td", { className: "py-3 font-medium text-left", children: "XXL" }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("td", { className: "py-3", children: "44-46" }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("td", { className: "py-3", children: "31" }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("td", { className: "py-3", children: "21" })
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
      "button",
      {
        onClick: onClose,
        className: "w-full mt-6 py-2.5 bg-black text-white text-sm font-medium rounded-md hover:bg-gray-800 transition-colors",
        children: "Got it"
      }
    )
  ] }) });
};

// src/components/ProductAttributes/ProductAttributes.tsx
var import_jsx_runtime4 = require("react/jsx-runtime");
var ProductAttributes = ({
  product,
  selectedSize,
  selectedColor,
  onSizeSelect,
  onColorSelect
}) => {
  const { sizes, colors, description, material, fit, gender } = product;
  const [showSizeChart, setShowSizeChart] = (0, import_react2.useState)(false);
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "space-y-6 mt-6", children: [
    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(SizeChart, { isOpen: showSizeChart, onClose: () => setShowSizeChart(false) }),
    /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("h3", { className: "text-sm font-medium text-gray-900 mb-3", children: "Color" }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "flex flex-wrap gap-3", children: colors.map((color) => /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
        "button",
        {
          onClick: () => onColorSelect(color),
          className: `w-10 h-10 rounded-full border-2 flex items-center justify-center transition-all ${selectedColor === color ? "border-black scale-110" : "border-transparent hover:scale-105"}`,
          style: { backgroundColor: color },
          "aria-label": `Select color ${color}`,
          children: selectedColor === color && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "block w-2 h-2 bg-white rounded-full shadow-sm" })
        },
        color
      )) })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "flex justify-between items-center mb-3", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("h3", { className: "text-sm font-medium text-gray-900", children: "Size" }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
          "button",
          {
            onClick: () => setShowSizeChart(true),
            className: "text-xs text-blue-600 underline hover:text-blue-800",
            children: "Size Chart"
          }
        )
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "grid grid-cols-4 gap-2", children: sizes.map((size) => /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
        "button",
        {
          onClick: () => onSizeSelect(size),
          className: `py-2 text-sm font-medium rounded-md border transition-all ${selectedSize === size ? "bg-black text-white border-black" : "bg-white text-gray-900 border-gray-200 hover:border-gray-900"}`,
          children: size
        },
        size
      )) })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "pt-4 border-t border-gray-100 space-y-3", children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { className: "text-gray-600 text-sm leading-relaxed", children: description }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "grid grid-cols-2 gap-4 text-xs text-gray-500 mt-4 bg-gray-50 p-3 rounded-lg", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "block font-medium text-gray-900", children: "Material" }),
          material
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "block font-medium text-gray-900", children: "Fit" }),
          fit
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "block font-medium text-gray-900", children: "Gender" }),
          gender
        ] })
      ] })
    ] })
  ] });
};

// src/components/ProductCard/ProductCard.tsx
var import_jsx_runtime5 = require("react/jsx-runtime");
var ProductCard = ({ product, onAddToCart, onBuyNow }) => {
  const [selectedSize, setSelectedSize] = (0, import_react3.useState)(null);
  const [selectedColor, setSelectedColor] = (0, import_react3.useState)(null);
  const handleAddToCart = () => {
    if (selectedSize && selectedColor && onAddToCart) {
      onAddToCart(product, selectedSize, selectedColor);
    }
  };
  const isAddToCartDisabled = !selectedSize || !selectedColor || !product.stock;
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "bg-white min-h-screen text-gray-900 font-sans pb-24 mobile-only", children: [
    " ",
    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(ProductGallery, { images: product.images, productName: product.name }),
    /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "px-4 pb-4", children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(ProductInfo, { product }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
        ProductAttributes,
        {
          product,
          selectedSize,
          selectedColor,
          onSizeSelect: setSelectedSize,
          onColorSelect: setSelectedColor
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-100 mobile-only shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] grid grid-cols-2 gap-3", children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
          "button",
          {
            onClick: handleAddToCart,
            disabled: isAddToCartDisabled,
            className: `py-3 px-4 rounded-full font-bold transition-all transform active:scale-95 border-2 ${isAddToCartDisabled ? "bg-gray-100 text-gray-400 border-gray-100 cursor-not-allowed" : "bg-white text-black border-black hover:bg-gray-50"}`,
            children: "Add to Cart"
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
          "button",
          {
            onClick: () => {
              if (selectedSize && selectedColor && onBuyNow) {
                onBuyNow(product, selectedSize, selectedColor);
              }
            },
            disabled: isAddToCartDisabled,
            className: `py-3 px-4 rounded-full font-bold text-white transition-all transform active:scale-95 ${isAddToCartDisabled ? "bg-gray-300 cursor-not-allowed" : "bg-black hover:bg-gray-800 shadow-lg"}`,
            children: product.stock > 0 ? "Buy Now" : "Out of Stock"
          }
        )
      ] })
    ] })
  ] });
};

// src/components/button/button.tsx
var import_jsx_runtime6 = require("react/jsx-runtime");
function Button({ children, ...props }) {
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
    "button",
    {
      ...props,
      className: "px-6 py-3 bg-black text-white text-sm tracking-wide hover:bg-neutral-800 transition-colors",
      children
    }
  );
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  Button,
  ProductAttributes,
  ProductCard,
  ProductGallery,
  ProductInfo,
  SizeChart
});
