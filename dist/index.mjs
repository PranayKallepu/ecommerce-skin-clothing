// src/theme/tokens.ts
var tokens = {
  colors: {
    primary: {
      DEFAULT: "#000000",
      foreground: "#ffffff"
    },
    secondary: {
      DEFAULT: "#f3f4f6",
      foreground: "#111827"
    },
    accent: {
      DEFAULT: "#3b82f6",
      foreground: "#ffffff"
    },
    muted: {
      DEFAULT: "#f9fafb",
      foreground: "#6b7280"
    },
    destructive: {
      DEFAULT: "#ef4444",
      foreground: "#ffffff"
    },
    border: "#e5e7eb",
    background: "#ffffff"
  },
  spacing: {
    px: "1px",
    0: "0px",
    0.5: "0.125rem",
    1: "0.25rem",
    1.5: "0.375rem",
    2: "0.5rem",
    2.5: "0.625rem",
    3: "0.75rem",
    3.5: "0.875rem",
    4: "1rem",
    5: "1.25rem",
    6: "1.5rem",
    8: "2rem",
    10: "2.5rem",
    12: "3rem"
  },
  borderRadius: {
    none: "0px",
    sm: "0.125rem",
    DEFAULT: "0.25rem",
    md: "0.375rem",
    lg: "0.5rem",
    xl: "0.75rem",
    "2xl": "1rem",
    "3xl": "1.5rem",
    full: "9999px"
  }
};

// src/theme/tailwind-preset.ts
var ecommerceSkinPreset = {
  theme: {
    extend: {
      colors: {
        skin: tokens.colors
      },
      spacing: {
        skin: tokens.spacing
      },
      borderRadius: {
        skin: tokens.borderRadius
      }
    }
  }
};

// src/primitives/Button/Button.tsx
import React from "react";
import { jsx } from "react/jsx-runtime";
var Button = React.forwardRef(
  ({ className = "", variant = "primary", size = "md", children, ...props }, ref) => {
    const baseStyles = "inline-flex items-center justify-center rounded-full font-bold transition-all transform active:scale-95 focus:outline-none focus:ring-2 focus:ring-offset-2";
    const variants = {
      primary: "bg-skin-primary text-skin-primary-foreground hover:bg-gray-800 focus:ring-skin-primary",
      secondary: "bg-skin-secondary text-skin-secondary-foreground hover:bg-gray-200 focus:ring-skin-secondary-foreground",
      outline: "bg-transparent border-2 border-skin-primary text-skin-primary hover:bg-skin-muted focus:ring-skin-primary"
    };
    const sizes = {
      sm: "py-2 px-3 text-sm",
      md: "py-3 px-4 text-base",
      lg: "py-4 px-6 text-lg"
    };
    const disabledStyles = props.disabled ? "opacity-50 cursor-not-allowed transform-none" : "";
    const compiledVariant = variants[variant];
    return /* @__PURE__ */ jsx(
      "button",
      {
        ref,
        className: `${baseStyles} ${compiledVariant} ${sizes[size]} ${disabledStyles} ${className}`.trim(),
        ...props,
        children
      }
    );
  }
);
Button.displayName = "Button";

// src/commerce/SizeChart/SizeChart.tsx
import { jsx as jsx2, jsxs } from "react/jsx-runtime";
var SizeChart = ({ isOpen, onClose, unit = "in", className = "" }) => {
  if (!isOpen) return null;
  return /* @__PURE__ */ jsx2("div", { className: `fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 ${className}`.trim(), children: /* @__PURE__ */ jsxs("div", { className: "bg-white w-full max-w-sm rounded-lg p-6 relative animate-in fade-in zoom-in duration-200", children: [
    /* @__PURE__ */ jsx2(
      "button",
      {
        onClick: onClose,
        className: "absolute top-4 right-4 text-gray-400 hover:text-black",
        "aria-label": "Close Size Chart",
        children: "\u2715"
      }
    ),
    /* @__PURE__ */ jsx2("h2", { className: "text-xl font-bold mb-4", children: "Size Guide" }),
    /* @__PURE__ */ jsxs("p", { className: "text-sm text-gray-500 mb-4", children: [
      "All measurements are in ",
      unit === "in" ? "inches" : "centimeters",
      "."
    ] }),
    /* @__PURE__ */ jsx2("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxs("table", { className: "w-full text-sm text-center", children: [
      /* @__PURE__ */ jsx2("thead", { children: /* @__PURE__ */ jsxs("tr", { className: "border-b border-gray-200", children: [
        /* @__PURE__ */ jsx2("th", { className: "py-2 text-left", children: "Size" }),
        /* @__PURE__ */ jsx2("th", { className: "py-2", children: "Chest" }),
        /* @__PURE__ */ jsx2("th", { className: "py-2", children: "Length" }),
        /* @__PURE__ */ jsx2("th", { className: "py-2", children: "Shoulder" })
      ] }) }),
      /* @__PURE__ */ jsxs("tbody", { className: "divide-y divide-gray-100", children: [
        /* @__PURE__ */ jsxs("tr", { children: [
          /* @__PURE__ */ jsx2("td", { className: "py-3 font-medium text-left", children: "S" }),
          /* @__PURE__ */ jsx2("td", { className: "py-3", children: "36-38" }),
          /* @__PURE__ */ jsx2("td", { className: "py-3", children: "27" }),
          /* @__PURE__ */ jsx2("td", { className: "py-3", children: "17" })
        ] }),
        /* @__PURE__ */ jsxs("tr", { children: [
          /* @__PURE__ */ jsx2("td", { className: "py-3 font-medium text-left", children: "M" }),
          /* @__PURE__ */ jsx2("td", { className: "py-3", children: "38-40" }),
          /* @__PURE__ */ jsx2("td", { className: "py-3", children: "28" }),
          /* @__PURE__ */ jsx2("td", { className: "py-3", children: "18" })
        ] }),
        /* @__PURE__ */ jsxs("tr", { children: [
          /* @__PURE__ */ jsx2("td", { className: "py-3 font-medium text-left", children: "L" }),
          /* @__PURE__ */ jsx2("td", { className: "py-3", children: "40-42" }),
          /* @__PURE__ */ jsx2("td", { className: "py-3", children: "29" }),
          /* @__PURE__ */ jsx2("td", { className: "py-3", children: "19" })
        ] }),
        /* @__PURE__ */ jsxs("tr", { children: [
          /* @__PURE__ */ jsx2("td", { className: "py-3 font-medium text-left", children: "XL" }),
          /* @__PURE__ */ jsx2("td", { className: "py-3", children: "42-44" }),
          /* @__PURE__ */ jsx2("td", { className: "py-3", children: "30" }),
          /* @__PURE__ */ jsx2("td", { className: "py-3", children: "20" })
        ] }),
        /* @__PURE__ */ jsxs("tr", { children: [
          /* @__PURE__ */ jsx2("td", { className: "py-3 font-medium text-left", children: "XXL" }),
          /* @__PURE__ */ jsx2("td", { className: "py-3", children: "44-46" }),
          /* @__PURE__ */ jsx2("td", { className: "py-3", children: "31" }),
          /* @__PURE__ */ jsx2("td", { className: "py-3", children: "21" })
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ jsx2(
      "button",
      {
        onClick: onClose,
        className: "w-full mt-6 py-2.5 bg-black text-white text-sm font-medium rounded-md hover:bg-gray-800 transition-colors",
        children: "Got it"
      }
    )
  ] }) });
};

// src/commerce/VariantSelector/VariantSelector.tsx
import { useState } from "react";
import { jsx as jsx3, jsxs as jsxs2 } from "react/jsx-runtime";
var VariantSelector = ({
  product,
  selectedSize,
  selectedColor,
  onSizeSelect,
  onColorSelect,
  className = ""
}) => {
  const { sizes, colors, description, material, fit, gender } = product;
  const [showSizeChart, setShowSizeChart] = useState(false);
  return /* @__PURE__ */ jsxs2("div", { className: `space-y-6 mt-6 ${className}`.trim(), children: [
    /* @__PURE__ */ jsx3(SizeChart, { isOpen: showSizeChart, onClose: () => setShowSizeChart(false) }),
    /* @__PURE__ */ jsxs2("div", { children: [
      /* @__PURE__ */ jsx3("h3", { className: "text-sm font-medium text-gray-900 mb-3", children: "Color" }),
      /* @__PURE__ */ jsx3("div", { className: "flex flex-wrap gap-3", children: colors.map((color) => /* @__PURE__ */ jsx3(
        "button",
        {
          onClick: () => onColorSelect(color),
          className: `w-10 h-10 rounded-full border-2 flex items-center justify-center transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-900 ${selectedColor === color ? "border-black scale-110" : "border-transparent hover:scale-105"}`,
          style: { backgroundColor: color },
          "aria-label": `Select color ${color}`,
          children: selectedColor === color && /* @__PURE__ */ jsx3("span", { className: "block w-2 h-2 bg-white rounded-full shadow-sm" })
        },
        color
      )) })
    ] }),
    /* @__PURE__ */ jsxs2("div", { children: [
      /* @__PURE__ */ jsxs2("div", { className: "flex justify-between items-center mb-3", children: [
        /* @__PURE__ */ jsx3("h3", { className: "text-sm font-medium text-gray-900", children: "Size" }),
        /* @__PURE__ */ jsx3(
          "button",
          {
            onClick: () => setShowSizeChart(true),
            className: "text-xs text-blue-600 underline hover:text-blue-800",
            children: "Size Chart"
          }
        )
      ] }),
      /* @__PURE__ */ jsx3("div", { className: "grid grid-cols-4 gap-2", children: sizes.map((size) => /* @__PURE__ */ jsx3(
        "button",
        {
          onClick: () => onSizeSelect(size),
          className: `py-2 text-sm font-medium rounded-md border transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-900 ${selectedSize === size ? "bg-black text-white border-black" : "bg-white text-gray-900 border-gray-200 hover:border-gray-900"}`,
          children: size
        },
        size
      )) })
    ] }),
    /* @__PURE__ */ jsxs2("div", { className: "pt-4 border-t border-gray-100 space-y-3", children: [
      /* @__PURE__ */ jsx3("p", { className: "text-gray-600 text-sm leading-relaxed", children: description }),
      /* @__PURE__ */ jsxs2("div", { className: "grid grid-cols-2 gap-4 text-xs text-gray-500 mt-4 bg-gray-50 p-3 rounded-lg", children: [
        /* @__PURE__ */ jsxs2("div", { children: [
          /* @__PURE__ */ jsx3("span", { className: "block font-medium text-gray-900", children: "Material" }),
          material
        ] }),
        /* @__PURE__ */ jsxs2("div", { children: [
          /* @__PURE__ */ jsx3("span", { className: "block font-medium text-gray-900", children: "Fit" }),
          fit
        ] }),
        /* @__PURE__ */ jsxs2("div", { children: [
          /* @__PURE__ */ jsx3("span", { className: "block font-medium text-gray-900", children: "Gender" }),
          gender
        ] })
      ] })
    ] })
  ] });
};

// src/layouts/ProductCard/ProductCard.tsx
import { useState as useState3 } from "react";

// src/layouts/ProductGallery/ProductGallery.tsx
import { useState as useState2 } from "react";
import { Fragment, jsx as jsx4, jsxs as jsxs3 } from "react/jsx-runtime";
var ProductGallery = ({ images, productName, className = "" }) => {
  const [currentIndex, setCurrentIndex] = useState2(0);
  if (!images || images.length === 0) {
    return /* @__PURE__ */ jsx4("div", { className: `w-full h-96 bg-gray-200 flex items-center justify-center text-gray-500 rounded-lg ${className}`.trim(), children: "No Image" });
  }
  const nextImage = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };
  const prevImage = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };
  return /* @__PURE__ */ jsxs3("div", { className: `relative w-full aspect-[3/4] overflow-hidden bg-gray-100 rounded-lg ${className}`.trim(), children: [
    /* @__PURE__ */ jsx4(
      "img",
      {
        src: images[currentIndex],
        alt: `${productName} - View ${currentIndex + 1}`,
        className: "w-full h-full object-cover object-center"
      }
    ),
    images.length > 1 && /* @__PURE__ */ jsxs3(Fragment, { children: [
      /* @__PURE__ */ jsx4(
        "button",
        {
          onClick: prevImage,
          className: "absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 p-2 rounded-full shadow-md hover:bg-white transition-colors focus:outline-none focus:ring-2 focus:ring-black",
          "aria-label": "Previous image",
          children: "\u2190"
        }
      ),
      /* @__PURE__ */ jsx4(
        "button",
        {
          onClick: nextImage,
          className: "absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 p-2 rounded-full shadow-md hover:bg-white transition-colors focus:outline-none focus:ring-2 focus:ring-black",
          "aria-label": "Next image",
          children: "\u2192"
        }
      ),
      /* @__PURE__ */ jsx4("div", { className: "absolute bottom-4 left-0 right-0 flex justify-center gap-2", children: images.map((_, idx) => /* @__PURE__ */ jsx4(
        "button",
        {
          onClick: () => setCurrentIndex(idx),
          className: `w-2 h-2 rounded-full transition-all focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-black ${idx === currentIndex ? "bg-black w-4" : "bg-gray-400"}`,
          "aria-label": `Go to image ${idx + 1}`
        },
        idx
      )) })
    ] })
  ] });
};

// src/layouts/ProductInfo/ProductInfo.tsx
import { Fragment as Fragment2, jsx as jsx5, jsxs as jsxs4 } from "react/jsx-runtime";
var ProductInfo = ({ product, className = "" }) => {
  const { name, brand, price, discountPrice, currency, rating, reviewCount } = product;
  const formatPrice = (amount) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency
    }).format(amount);
  };
  return /* @__PURE__ */ jsxs4("div", { className: `space-y-2 mt-4 ${className}`.trim(), children: [
    /* @__PURE__ */ jsxs4("div", { className: "flex justify-between items-start", children: [
      /* @__PURE__ */ jsxs4("div", { children: [
        /* @__PURE__ */ jsx5("h2", { className: "text-sm font-medium text-gray-500 uppercase tracking-wide", children: brand }),
        /* @__PURE__ */ jsx5("h1", { className: "text-2xl font-bold text-gray-900 mt-1", children: name })
      ] }),
      /* @__PURE__ */ jsxs4("div", { className: "flex items-center gap-1 bg-gray-100 px-2 py-1 rounded-md", "aria-label": `Rating: ${rating} out of 5 stars`, children: [
        /* @__PURE__ */ jsx5("span", { className: "text-yellow-500", "aria-hidden": "true", children: "\u2605" }),
        /* @__PURE__ */ jsx5("span", { className: "text-sm font-medium", children: rating }),
        /* @__PURE__ */ jsxs4("span", { className: "text-xs text-gray-500", children: [
          "(",
          reviewCount,
          ")"
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsx5("div", { className: "flex items-baseline gap-3 mt-2", children: discountPrice ? /* @__PURE__ */ jsxs4(Fragment2, { children: [
      /* @__PURE__ */ jsx5("span", { className: "text-xl font-bold text-red-600", children: formatPrice(discountPrice) }),
      /* @__PURE__ */ jsx5("span", { className: "text-lg text-gray-400 line-through", children: formatPrice(price) }),
      /* @__PURE__ */ jsxs4("span", { className: "text-sm font-medium text-green-600 bg-green-50 px-2 py-0.5 rounded", children: [
        Math.round((price - discountPrice) / price * 100),
        "% OFF"
      ] })
    ] }) : /* @__PURE__ */ jsx5("span", { className: "text-xl font-bold text-gray-900", children: formatPrice(price) }) })
  ] });
};

// src/layouts/ProductCard/ProductCard.tsx
import { jsx as jsx6, jsxs as jsxs5 } from "react/jsx-runtime";
var ProductCard = ({
  product,
  onAddToCart,
  onBuyNow,
  components = {},
  className = ""
}) => {
  const [selectedSize, setSelectedSize] = useState3(null);
  const [selectedColor, setSelectedColor] = useState3(null);
  const handleAddToCart = () => {
    if (selectedSize && selectedColor && onAddToCart) {
      onAddToCart(product, selectedSize, selectedColor);
    }
  };
  const handleBuyNow = () => {
    if (selectedSize && selectedColor && onBuyNow) {
      onBuyNow(product, selectedSize, selectedColor);
    }
  };
  const isAddToCartDisabled = !selectedSize || !selectedColor || !product.stock;
  const { AddToCartButton, BuyNowButton } = components;
  return /* @__PURE__ */ jsxs5("div", { className: `bg-white min-h-screen text-gray-900 font-sans pb-24 mobile-only ${className}`.trim(), children: [
    /* @__PURE__ */ jsx6(ProductGallery, { images: product.images, productName: product.name }),
    /* @__PURE__ */ jsxs5("div", { className: "px-4 pb-4", children: [
      /* @__PURE__ */ jsx6(ProductInfo, { product }),
      /* @__PURE__ */ jsx6(
        VariantSelector,
        {
          product,
          selectedSize,
          selectedColor,
          onSizeSelect: setSelectedSize,
          onColorSelect: setSelectedColor
        }
      ),
      /* @__PURE__ */ jsxs5("div", { className: "fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-100 mobile-only shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] grid grid-cols-2 gap-3 z-40", children: [
        AddToCartButton ? /* @__PURE__ */ jsx6(
          AddToCartButton,
          {
            onClick: handleAddToCart,
            disabled: isAddToCartDisabled,
            product,
            selectedSize,
            selectedColor
          }
        ) : /* @__PURE__ */ jsx6(
          Button,
          {
            onClick: handleAddToCart,
            disabled: isAddToCartDisabled,
            variant: "outline",
            className: "w-full",
            children: "Add to Cart"
          }
        ),
        BuyNowButton ? /* @__PURE__ */ jsx6(
          BuyNowButton,
          {
            onClick: handleBuyNow,
            disabled: isAddToCartDisabled,
            product,
            selectedSize,
            selectedColor
          }
        ) : /* @__PURE__ */ jsx6(
          Button,
          {
            onClick: handleBuyNow,
            disabled: isAddToCartDisabled,
            variant: "primary",
            className: "w-full shadow-lg",
            children: product.stock > 0 ? "Buy Now" : "Out of Stock"
          }
        )
      ] })
    ] })
  ] });
};
export {
  Button,
  ProductCard,
  ProductGallery,
  ProductInfo,
  SizeChart,
  VariantSelector,
  ecommerceSkinPreset,
  tokens
};
