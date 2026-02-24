import React, { useState } from 'react';
import { ClothingProduct, ClothingSize, ComponentOverrides, ProductCardComponents } from '../../types';
import { ProductGallery } from '../ProductGallery/ProductGallery';
import { ProductInfo } from '../ProductInfo/ProductInfo';
import { VariantSelector } from '../../commerce/VariantSelector/VariantSelector';
import { Button } from '../../primitives/Button/Button';

export interface ProductCardProps extends ComponentOverrides {
    product: ClothingProduct;
    onAddToCart?: (product: ClothingProduct, size: ClothingSize, color: string) => void;
    onBuyNow?: (product: ClothingProduct, size: ClothingSize, color: string) => void;
    components?: ProductCardComponents;
}

export const ProductCard: React.FC<ProductCardProps> = ({
    product,
    onAddToCart,
    onBuyNow,
    components = {},
    className = ''
}) => {
    const [selectedSize, setSelectedSize] = useState<ClothingSize | null>(null);
    const [selectedColor, setSelectedColor] = useState<string | null>(null);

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

    return (
        <div className={`bg-white min-h-screen text-gray-900 font-sans pb-24 mobile-only ${className}`.trim()}>
            {/* Gallery Section */}
            <ProductGallery images={product.images} productName={product.name} />

            <div className="px-4 pb-4">
                {/* Info Section */}
                <ProductInfo product={product} />

                {/* Attributes Section */}
                <VariantSelector
                    product={product}
                    selectedSize={selectedSize}
                    selectedColor={selectedColor}
                    onSizeSelect={setSelectedSize}
                    onColorSelect={setSelectedColor}
                />

                {/* Sticky/Fixed Bottom Action Bar */}
                <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-100 mobile-only shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] grid grid-cols-2 gap-3 z-40">
                    {AddToCartButton ? (
                        <AddToCartButton
                            onClick={handleAddToCart}
                            disabled={isAddToCartDisabled}
                            product={product}
                            selectedSize={selectedSize}
                            selectedColor={selectedColor}
                        />
                    ) : (
                        <Button
                            onClick={handleAddToCart}
                            disabled={isAddToCartDisabled}
                            variant="outline"
                            className="w-full"
                        >
                            Add to Cart
                        </Button>
                    )}

                    {BuyNowButton ? (
                        <BuyNowButton
                            onClick={handleBuyNow}
                            disabled={isAddToCartDisabled}
                            product={product}
                            selectedSize={selectedSize}
                            selectedColor={selectedColor}
                        />
                    ) : (
                        <Button
                            onClick={handleBuyNow}
                            disabled={isAddToCartDisabled}
                            variant="primary"
                            className="w-full shadow-lg"
                        >
                            {product.stock > 0 ? 'Buy Now' : 'Out of Stock'}
                        </Button>
                    )}
                </div>
            </div>
        </div>
    );
};
