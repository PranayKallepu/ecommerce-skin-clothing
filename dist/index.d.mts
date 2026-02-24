import React$1 from 'react';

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
interface ComponentOverrides {
    className?: string;
}
interface ProductCardComponents {
    AddToCartButton?: React.ComponentType<any>;
    BuyNowButton?: React.ComponentType<any>;
}

declare const tokens: {
    colors: {
        primary: {
            DEFAULT: string;
            foreground: string;
        };
        secondary: {
            DEFAULT: string;
            foreground: string;
        };
        accent: {
            DEFAULT: string;
            foreground: string;
        };
        muted: {
            DEFAULT: string;
            foreground: string;
        };
        destructive: {
            DEFAULT: string;
            foreground: string;
        };
        border: string;
        background: string;
    };
    spacing: {
        px: string;
        0: string;
        0.5: string;
        1: string;
        1.5: string;
        2: string;
        2.5: string;
        3: string;
        3.5: string;
        4: string;
        5: string;
        6: string;
        8: string;
        10: string;
        12: string;
    };
    borderRadius: {
        none: string;
        sm: string;
        DEFAULT: string;
        md: string;
        lg: string;
        xl: string;
        '2xl': string;
        '3xl': string;
        full: string;
    };
};

/** @type {import('tailwindcss').Config} */
declare const ecommerceSkinPreset: {
    theme: {
        extend: {
            colors: {
                skin: {
                    primary: {
                        DEFAULT: string;
                        foreground: string;
                    };
                    secondary: {
                        DEFAULT: string;
                        foreground: string;
                    };
                    accent: {
                        DEFAULT: string;
                        foreground: string;
                    };
                    muted: {
                        DEFAULT: string;
                        foreground: string;
                    };
                    destructive: {
                        DEFAULT: string;
                        foreground: string;
                    };
                    border: string;
                    background: string;
                };
            };
            spacing: {
                skin: {
                    px: string;
                    0: string;
                    0.5: string;
                    1: string;
                    1.5: string;
                    2: string;
                    2.5: string;
                    3: string;
                    3.5: string;
                    4: string;
                    5: string;
                    6: string;
                    8: string;
                    10: string;
                    12: string;
                };
            };
            borderRadius: {
                skin: {
                    none: string;
                    sm: string;
                    DEFAULT: string;
                    md: string;
                    lg: string;
                    xl: string;
                    '2xl': string;
                    '3xl': string;
                    full: string;
                };
            };
        };
    };
};

interface ButtonProps extends React$1.ButtonHTMLAttributes<HTMLButtonElement>, ComponentOverrides {
    variant?: 'primary' | 'secondary' | 'outline';
    size?: 'sm' | 'md' | 'lg';
}
declare const Button: React$1.ForwardRefExoticComponent<ButtonProps & React$1.RefAttributes<HTMLButtonElement>>;

interface SizeChartProps extends ComponentOverrides {
    isOpen: boolean;
    onClose: () => void;
    unit?: 'cm' | 'in';
}
declare const SizeChart: React$1.FC<SizeChartProps>;

interface VariantSelectorProps extends ComponentOverrides {
    product: ClothingProduct;
    selectedSize: ClothingSize | null;
    selectedColor: string | null;
    onSizeSelect: (size: ClothingSize) => void;
    onColorSelect: (color: string) => void;
}
declare const VariantSelector: React$1.FC<VariantSelectorProps>;

interface ProductCardProps extends ComponentOverrides {
    product: ClothingProduct;
    onAddToCart?: (product: ClothingProduct, size: ClothingSize, color: string) => void;
    onBuyNow?: (product: ClothingProduct, size: ClothingSize, color: string) => void;
    components?: ProductCardComponents;
}
declare const ProductCard: React$1.FC<ProductCardProps>;

interface ProductGalleryProps extends ComponentOverrides {
    images: string[];
    productName: string;
}
declare const ProductGallery: React$1.FC<ProductGalleryProps>;

interface ProductInfoProps extends ComponentOverrides {
    product: ClothingProduct;
}
declare const ProductInfo: React$1.FC<ProductInfoProps>;

export { Button, type ButtonProps, type ClothingFit, type ClothingGender, type ClothingProduct, type ClothingSize, type ComponentOverrides, ProductCard, type ProductCardComponents, type ProductCardProps, ProductGallery, type ProductGalleryProps, ProductInfo, type ProductInfoProps, SizeChart, VariantSelector, type VariantSelectorProps, ecommerceSkinPreset, tokens };
