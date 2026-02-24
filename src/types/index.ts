export type ClothingSize = 'S' | 'M' | 'L' | 'XL' | 'XXL';
export type ClothingFit = 'Slim' | 'Regular' | 'Oversized';
export type ClothingGender = 'Men' | 'Women' | 'Unisex';

export interface ClothingProduct {
    id: string;
    name: string;
    brand: string;
    description: string;

    // Pricing
    price: number;
    discountPrice?: number;
    currency: string;

    // Visuals
    images: string[];

    // Variants/Attributes
    sizes: ClothingSize[];
    colors: string[]; // Hex codes or names
    material: string;
    fit: ClothingFit;
    gender: ClothingGender;

    // Inventory/Meta
    stock: number;
    rating: number;
    reviewCount?: number;
}

export interface ComponentOverrides {
    className?: string;
}

export interface ProductCardComponents {
    AddToCartButton?: React.ComponentType<any>;
    BuyNowButton?: React.ComponentType<any>;
}

