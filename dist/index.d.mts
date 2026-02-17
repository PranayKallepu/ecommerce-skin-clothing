import React from 'react';
import * as react_jsx_runtime from 'react/jsx-runtime';

type ClothingSize = 'S' | 'M' | 'L' | 'XL' | 'XXL';
type ClothingFit = 'Slim' | 'Regular' | 'Oversized';
type ClothingGender = 'Men' | 'Women' | 'Unisex';
interface ClothingProduct {
    id: string;
    name: string;
    brand: string;
    description: string;
    price: number;
    discountPrice?: number;
    currency: string;
    images: string[];
    sizes: ClothingSize[];
    colors: string[];
    material: string;
    fit: ClothingFit;
    gender: ClothingGender;
    stock: number;
    rating: number;
    reviewCount?: number;
}

interface ProductCardProps {
    product: ClothingProduct;
    onAddToCart?: (product: ClothingProduct, size: ClothingSize, color: string) => void;
    onBuyNow?: (product: ClothingProduct, size: ClothingSize, color: string) => void;
}
declare const ProductCard: React.FC<ProductCardProps>;

interface ProductGalleryProps {
    images: string[];
    productName: string;
}
declare const ProductGallery: React.FC<ProductGalleryProps>;

interface ProductInfoProps {
    product: ClothingProduct;
}
declare const ProductInfo: React.FC<ProductInfoProps>;

interface ProductAttributesProps {
    product: ClothingProduct;
    selectedSize: ClothingSize | null;
    selectedColor: string | null;
    onSizeSelect: (size: ClothingSize) => void;
    onColorSelect: (color: string) => void;
}
declare const ProductAttributes: React.FC<ProductAttributesProps>;

interface SizeChartProps {
    isOpen: boolean;
    onClose: () => void;
    unit?: 'cm' | 'in';
}
declare const SizeChart: React.FC<SizeChartProps>;

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
}
declare function Button({ children, ...props }: ButtonProps): react_jsx_runtime.JSX.Element;

export { Button, type ClothingFit, type ClothingGender, type ClothingProduct, type ClothingSize, ProductAttributes, ProductCard, type ProductCardProps, ProductGallery, ProductInfo, SizeChart };
