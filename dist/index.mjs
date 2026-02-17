// src/components/ProductCard/ProductCard.tsx
import { useState as useState3 } from "react";

// src/components/ProductGallery/ProductGallery.tsx
import { useState } from "react";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
var ProductGallery = ({ images, productName }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  if (!images || images.length === 0) {
    return /* @__PURE__ */ jsx("div", { className: "w-full h-96 bg-gray-200 flex items-center justify-center text-gray-500", children: "No Image" });
  }
  const nextImage = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };
  const prevImage = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };
  return /* @__PURE__ */ jsxs("div", { className: "relative w-full aspect-[3/4] overflow-hidden bg-gray-100 rounded-lg", children: [
    /* @__PURE__ */ jsx(
      "img",
      {
        src: images[currentIndex],
        alt: `${productName} - View ${currentIndex + 1}`,
        className: "w-full h-full object-cover object-center"
      }
    ),
    images.length > 1 && /* @__PURE__ */ jsxs(Fragment, { children: [
      /* @__PURE__ */ jsx(
        "button",
        {
          onClick: prevImage,
          className: "absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 p-2 rounded-full shadow-md hover:bg-white transition-colors",
          "aria-label": "Previous image",
          children: "\u2190"
        }
      ),
      /* @__PURE__ */ jsx(
        "button",
        {
          onClick: nextImage,
          className: "absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 p-2 rounded-full shadow-md hover:bg-white transition-colors",
          "aria-label": "Next image",
          children: "\u2192"
        }
      ),
      /* @__PURE__ */ jsx("div", { className: "absolute bottom-4 left-0 right-0 flex justify-center gap-2", children: images.map((_, idx) => /* @__PURE__ */ jsx(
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
import { Fragment as Fragment2, jsx as jsx2, jsxs as jsxs2 } from "react/jsx-runtime";
var ProductInfo = ({ product }) => {
  const { name, brand, price, discountPrice, currency, rating, reviewCount } = product;
  const formatPrice = (amount) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency
    }).format(amount);
  };
  return /* @__PURE__ */ jsxs2("div", { className: "space-y-2 mt-4", children: [
    /* @__PURE__ */ jsxs2("div", { className: "flex justify-between items-start", children: [
      /* @__PURE__ */ jsxs2("div", { children: [
        /* @__PURE__ */ jsx2("h2", { className: "text-sm font-medium text-gray-500 uppercase tracking-wide", children: brand }),
        /* @__PURE__ */ jsx2("h1", { className: "text-2xl font-bold text-gray-900 mt-1", children: name })
      ] }),
      /* @__PURE__ */ jsxs2("div", { className: "flex items-center gap-1 bg-gray-100 px-2 py-1 rounded-md", children: [
        /* @__PURE__ */ jsx2("span", { className: "text-yellow-500", children: "\u2605" }),
        /* @__PURE__ */ jsx2("span", { className: "text-sm font-medium", children: rating }),
        /* @__PURE__ */ jsxs2("span", { className: "text-xs text-gray-500", children: [
          "(",
          reviewCount,
          ")"
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsx2("div", { className: "flex items-baseline gap-3 mt-2", children: discountPrice ? /* @__PURE__ */ jsxs2(Fragment2, { children: [
      /* @__PURE__ */ jsx2("span", { className: "text-xl font-bold text-red-600", children: formatPrice(discountPrice) }),
      /* @__PURE__ */ jsx2("span", { className: "text-lg text-gray-400 line-through", children: formatPrice(price) }),
      /* @__PURE__ */ jsxs2("span", { className: "text-sm font-medium text-green-600 bg-green-50 px-2 py-0.5 rounded", children: [
        Math.round((price - discountPrice) / price * 100),
        "% OFF"
      ] })
    ] }) : /* @__PURE__ */ jsx2("span", { className: "text-xl font-bold text-gray-900", children: formatPrice(price) }) })
  ] });
};

// src/components/ProductAttributes/ProductAttributes.tsx
import { useState as useState2 } from "react";

// src/components/SizeChart/SizeChart.tsx
import { jsx as jsx3, jsxs as jsxs3 } from "react/jsx-runtime";
var SizeChart = ({ isOpen, onClose, unit = "in" }) => {
  if (!isOpen) return null;
  return /* @__PURE__ */ jsx3("div", { className: "fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4", children: /* @__PURE__ */ jsxs3("div", { className: "bg-white w-full max-w-sm rounded-lg p-6 relative animate-in fade-in zoom-in duration-200", children: [
    /* @__PURE__ */ jsx3(
      "button",
      {
        onClick: onClose,
        className: "absolute top-4 right-4 text-gray-400 hover:text-black",
        "aria-label": "Close Size Chart",
        children: "\u2715"
      }
    ),
    /* @__PURE__ */ jsx3("h2", { className: "text-xl font-bold mb-4", children: "Size Guide" }),
    /* @__PURE__ */ jsxs3("p", { className: "text-sm text-gray-500 mb-4", children: [
      "All measurements are in ",
      unit === "in" ? "inches" : "centimeters",
      "."
    ] }),
    /* @__PURE__ */ jsx3("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxs3("table", { className: "w-full text-sm text-center", children: [
      /* @__PURE__ */ jsx3("thead", { children: /* @__PURE__ */ jsxs3("tr", { className: "border-b border-gray-200", children: [
        /* @__PURE__ */ jsx3("th", { className: "py-2 text-left", children: "Size" }),
        /* @__PURE__ */ jsx3("th", { className: "py-2", children: "Chest" }),
        /* @__PURE__ */ jsx3("th", { className: "py-2", children: "Length" }),
        /* @__PURE__ */ jsx3("th", { className: "py-2", children: "Shoulder" })
      ] }) }),
      /* @__PURE__ */ jsxs3("tbody", { className: "divide-y divide-gray-100", children: [
        /* @__PURE__ */ jsxs3("tr", { children: [
          /* @__PURE__ */ jsx3("td", { className: "py-3 font-medium text-left", children: "S" }),
          /* @__PURE__ */ jsx3("td", { className: "py-3", children: "36-38" }),
          /* @__PURE__ */ jsx3("td", { className: "py-3", children: "27" }),
          /* @__PURE__ */ jsx3("td", { className: "py-3", children: "17" })
        ] }),
        /* @__PURE__ */ jsxs3("tr", { children: [
          /* @__PURE__ */ jsx3("td", { className: "py-3 font-medium text-left", children: "M" }),
          /* @__PURE__ */ jsx3("td", { className: "py-3", children: "38-40" }),
          /* @__PURE__ */ jsx3("td", { className: "py-3", children: "28" }),
          /* @__PURE__ */ jsx3("td", { className: "py-3", children: "18" })
        ] }),
        /* @__PURE__ */ jsxs3("tr", { children: [
          /* @__PURE__ */ jsx3("td", { className: "py-3 font-medium text-left", children: "L" }),
          /* @__PURE__ */ jsx3("td", { className: "py-3", children: "40-42" }),
          /* @__PURE__ */ jsx3("td", { className: "py-3", children: "29" }),
          /* @__PURE__ */ jsx3("td", { className: "py-3", children: "19" })
        ] }),
        /* @__PURE__ */ jsxs3("tr", { children: [
          /* @__PURE__ */ jsx3("td", { className: "py-3 font-medium text-left", children: "XL" }),
          /* @__PURE__ */ jsx3("td", { className: "py-3", children: "42-44" }),
          /* @__PURE__ */ jsx3("td", { className: "py-3", children: "30" }),
          /* @__PURE__ */ jsx3("td", { className: "py-3", children: "20" })
        ] }),
        /* @__PURE__ */ jsxs3("tr", { children: [
          /* @__PURE__ */ jsx3("td", { className: "py-3 font-medium text-left", children: "XXL" }),
          /* @__PURE__ */ jsx3("td", { className: "py-3", children: "44-46" }),
          /* @__PURE__ */ jsx3("td", { className: "py-3", children: "31" }),
          /* @__PURE__ */ jsx3("td", { className: "py-3", children: "21" })
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ jsx3(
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
import { jsx as jsx4, jsxs as jsxs4 } from "react/jsx-runtime";
var ProductAttributes = ({
  product,
  selectedSize,
  selectedColor,
  onSizeSelect,
  onColorSelect
}) => {
  const { sizes, colors, description, material, fit, gender } = product;
  const [showSizeChart, setShowSizeChart] = useState2(false);
  return /* @__PURE__ */ jsxs4("div", { className: "space-y-6 mt-6", children: [
    /* @__PURE__ */ jsx4(SizeChart, { isOpen: showSizeChart, onClose: () => setShowSizeChart(false) }),
    /* @__PURE__ */ jsxs4("div", { children: [
      /* @__PURE__ */ jsx4("h3", { className: "text-sm font-medium text-gray-900 mb-3", children: "Color" }),
      /* @__PURE__ */ jsx4("div", { className: "flex flex-wrap gap-3", children: colors.map((color) => /* @__PURE__ */ jsx4(
        "button",
        {
          onClick: () => onColorSelect(color),
          className: `w-10 h-10 rounded-full border-2 flex items-center justify-center transition-all ${selectedColor === color ? "border-black scale-110" : "border-transparent hover:scale-105"}`,
          style: { backgroundColor: color },
          "aria-label": `Select color ${color}`,
          children: selectedColor === color && /* @__PURE__ */ jsx4("span", { className: "block w-2 h-2 bg-white rounded-full shadow-sm" })
        },
        color
      )) })
    ] }),
    /* @__PURE__ */ jsxs4("div", { children: [
      /* @__PURE__ */ jsxs4("div", { className: "flex justify-between items-center mb-3", children: [
        /* @__PURE__ */ jsx4("h3", { className: "text-sm font-medium text-gray-900", children: "Size" }),
        /* @__PURE__ */ jsx4(
          "button",
          {
            onClick: () => setShowSizeChart(true),
            className: "text-xs text-blue-600 underline hover:text-blue-800",
            children: "Size Chart"
          }
        )
      ] }),
      /* @__PURE__ */ jsx4("div", { className: "grid grid-cols-4 gap-2", children: sizes.map((size) => /* @__PURE__ */ jsx4(
        "button",
        {
          onClick: () => onSizeSelect(size),
          className: `py-2 text-sm font-medium rounded-md border transition-all ${selectedSize === size ? "bg-black text-white border-black" : "bg-white text-gray-900 border-gray-200 hover:border-gray-900"}`,
          children: size
        },
        size
      )) })
    ] }),
    /* @__PURE__ */ jsxs4("div", { className: "pt-4 border-t border-gray-100 space-y-3", children: [
      /* @__PURE__ */ jsx4("p", { className: "text-gray-600 text-sm leading-relaxed", children: description }),
      /* @__PURE__ */ jsxs4("div", { className: "grid grid-cols-2 gap-4 text-xs text-gray-500 mt-4 bg-gray-50 p-3 rounded-lg", children: [
        /* @__PURE__ */ jsxs4("div", { children: [
          /* @__PURE__ */ jsx4("span", { className: "block font-medium text-gray-900", children: "Material" }),
          material
        ] }),
        /* @__PURE__ */ jsxs4("div", { children: [
          /* @__PURE__ */ jsx4("span", { className: "block font-medium text-gray-900", children: "Fit" }),
          fit
        ] }),
        /* @__PURE__ */ jsxs4("div", { children: [
          /* @__PURE__ */ jsx4("span", { className: "block font-medium text-gray-900", children: "Gender" }),
          gender
        ] })
      ] })
    ] })
  ] });
};

// src/components/ProductCard/ProductCard.tsx
import { jsx as jsx5, jsxs as jsxs5 } from "react/jsx-runtime";
var ProductCard = ({ product, onAddToCart, onBuyNow }) => {
  const [selectedSize, setSelectedSize] = useState3(null);
  const [selectedColor, setSelectedColor] = useState3(null);
  const handleAddToCart = () => {
    if (selectedSize && selectedColor && onAddToCart) {
      onAddToCart(product, selectedSize, selectedColor);
    }
  };
  const isAddToCartDisabled = !selectedSize || !selectedColor || !product.stock;
  return /* @__PURE__ */ jsxs5("div", { className: "bg-white min-h-screen text-gray-900 font-sans pb-24 mobile-only", children: [
    " ",
    /* @__PURE__ */ jsx5(ProductGallery, { images: product.images, productName: product.name }),
    /* @__PURE__ */ jsxs5("div", { className: "px-4 pb-4", children: [
      /* @__PURE__ */ jsx5(ProductInfo, { product }),
      /* @__PURE__ */ jsx5(
        ProductAttributes,
        {
          product,
          selectedSize,
          selectedColor,
          onSizeSelect: setSelectedSize,
          onColorSelect: setSelectedColor
        }
      ),
      /* @__PURE__ */ jsxs5("div", { className: "fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-100 mobile-only shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] grid grid-cols-2 gap-3", children: [
        /* @__PURE__ */ jsx5(
          "button",
          {
            onClick: handleAddToCart,
            disabled: isAddToCartDisabled,
            className: `py-3 px-4 rounded-full font-bold transition-all transform active:scale-95 border-2 ${isAddToCartDisabled ? "bg-gray-100 text-gray-400 border-gray-100 cursor-not-allowed" : "bg-white text-black border-black hover:bg-gray-50"}`,
            children: "Add to Cart"
          }
        ),
        /* @__PURE__ */ jsx5(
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
import { jsx as jsx6 } from "react/jsx-runtime";
function Button({ children, ...props }) {
  return /* @__PURE__ */ jsx6(
    "button",
    {
      ...props,
      className: "px-6 py-3 bg-black text-white text-sm tracking-wide hover:bg-neutral-800 transition-colors",
      children
    }
  );
}
export {
  Button,
  ProductAttributes,
  ProductCard,
  ProductGallery,
  ProductInfo,
  SizeChart
};
