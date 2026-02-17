# ecommerce-skin-clothing

A reusable React + TypeScript UI component library designed for modern e-commerce "Clothing" product detail pages (PDP).

## Features

- 📱 **Mobile-First Design**: Optimized layouts for mobile devices.
- 🎨 **Customizable**: Clean, minimal styling that fits various brand aesthetics.
- ⚡ **TypeScript Support**: Fully typed components and interfaces.
- 🧩 **Modular Components**:
  - `ProductCard`: Main PDP container.
  - `ProductGallery`: Interactive image slider.
  - `ProductInfo`: Displays price, discount, and ratings.
  - `ProductAttributes`: Selectors for size and color.

## Installation

You can install this package locally or via npm (if published).

### Using npm

```bash
# If published to npm registry
npm install ecommerce-skin-clothing

# For local development (adjust path as needed)
npm install ../path/to/ecommerce-skin-clothing
```

### Using yarn

```bash
# If published to npm registry
yarn add ecommerce-skin-clothing

# For local development (adjust path as needed)
yarn add file:../path/to/ecommerce-skin-clothing
```

## Usage

Import the `ProductCard` component and the `ClothingProduct` type to use it in your React/Next.js application.

```tsx
import React from 'react';
import { ProductCard, ClothingProduct } from 'ecommerce-skin-clothing';

const sampleProduct: ClothingProduct = {
  id: 'sk-101',
  name: 'Essential Cotton T-Shirt',
  brand: 'Malicc Basic',
  description: 'Crafted from 100% organic cotton, this t-shirt offers breathable comfort required for everyday wear.',
  price: 35.00,
  discountPrice: 24.99,
  currency: 'USD',
  images: [
    '/images/shirt-front.jpg',
    '/images/shirt-back.jpg',
  ],
  sizes: ['S', 'M', 'L', 'XL'],
  colors: ['#000000', '#FFFFFF', '#6B7280'], // Black, White, Gray
  material: '100% Cotton',
  fit: 'Regular',
  gender: 'Men',
  stock: 120,
  rating: 4.8,
  reviewCount: 45
};

const ProductPage = () => {
  const handleAddToCart = (product, size, color) => {
    console.log('Added via Skin:', product.id, size, color);
    // Add to your cart logic here
  };

  const handleBuyNow = (product, size, color) => {
    console.log('Buy Now via Skin:', product.id, size, color);
    // Proceed to checkout logic here
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <ProductCard 
        product={sampleProduct} 
        onAddToCart={handleAddToCart}
        onBuyNow={handleBuyNow} 
      />
    </div>
  );
};

export default ProductPage;
```

## API Reference

### `ClothingProduct` Interface

| Property | Type | Description |
|----------|------|-------------|
| `id` | `string` | Unique product identifier. |
| `name` | `string` | Name of the product. |
| `brand` | `string` | Brand name. |
| `description` | `string` | Detailed product description. |
| `price` | `number` | Original price. |
| `discountPrice` | `number` (optional) | Sale price. |
| `currency` | `string` | Currency code (e.g., 'USD'). |
| `images` | `string[]` | Array of image URLs. |
| `sizes` | `ClothingSize[]` | Available sizes ('S', 'M', 'L', 'XL', 'XXL'). |
| `colors` | `string[]` | Array of hex color codes or names. |
| `material` | `string` | Fabric material info. |
| `fit` | `ClothingFit` | Fit type ('Slim', 'Regular', 'Oversized'). |
| `gender` | `ClothingGender` | Target gender ('Men', 'Women', 'Unisex'). |
| `stock` | `number` | Available stock count. |
| `rating` | `number` | Average rating (0-5). |
| `reviewCount` | `number` (optional) | Total number of reviews. |

### `ProductCard` Props

| Prop | Type | Description |
|------|------|-------------|
| `product` | `ClothingProduct` | The product data object. |
| `onAddToCart` | `(product, size, color) => void` | Callback function triggered when "Add to Cart" is clicked. |
| `onBuyNow` | `(product, size, color) => void` | Callback function triggered when "Buy Now" is clicked. |

## Development

To build the library locally:

```bash
# Install dependencies
npm install

# Build the package
npm run build
```

This uses `tsup` to bundle the library into the `dist` folder.
