import React, { useState } from 'react';
import { ClothingProduct, ClothingSize } from '../../types';
import { ProductGallery } from '../ProductGallery/ProductGallery';
import { ProductInfo } from '../ProductInfo/ProductInfo';
import { ProductAttributes } from '../ProductAttributes/ProductAttributes';

export interface ProductCardProps {
    product: ClothingProduct;
    onAddToCart?: (product: ClothingProduct, size: ClothingSize, color: string) => void;
    onBuyNow?: (product: ClothingProduct, size: ClothingSize, color: string) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart, onBuyNow }) => {
    const [selectedSize, setSelectedSize] = useState<ClothingSize | null>(null);
    const [selectedColor, setSelectedColor] = useState<string | null>(null);

    const handleAddToCart = () => {
        if (selectedSize && selectedColor && onAddToCart) {
            onAddToCart(product, selectedSize, selectedColor);
        } // Else validate/toast
    };

    const isAddToCartDisabled = !selectedSize || !selectedColor || !product.stock;

    return (
        <div className="bg-white min-h-screen text-gray-900 font-sans pb-24 mobile-only"> {/* Mobile-first container constraint */}

            {/* Gallery Section */}
            <ProductGallery images={product.images} productName={product.name} />

            <div className="px-4 pb-4">
                {/* Info Section */}
                <ProductInfo product={product} />

                {/* Attributes Section */}
                <ProductAttributes
                    product={product}
                    selectedSize={selectedSize}
                    selectedColor={selectedColor}
                    onSizeSelect={setSelectedSize}
                    onColorSelect={setSelectedColor}
                />

                {/* Sticky/Fixed Bottom Action Bar */}
                <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-100 mobile-only shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] grid grid-cols-2 gap-3">
                    <button
                        onClick={handleAddToCart}
                        disabled={isAddToCartDisabled}
                        className={`py-3 px-4 rounded-full font-bold transition-all transform active:scale-95 border-2 ${isAddToCartDisabled
                            ? 'bg-gray-100 text-gray-400 border-gray-100 cursor-not-allowed'
                            : 'bg-white text-black border-black hover:bg-gray-50'
                            }`}
                    >
                        Add to Cart
                    </button>
                    <button
                        onClick={() => {
                            if (selectedSize && selectedColor && onBuyNow) {
                                onBuyNow(product, selectedSize, selectedColor);
                            }
                        }}
                        disabled={isAddToCartDisabled}
                        className={`py-3 px-4 rounded-full font-bold text-white transition-all transform active:scale-95 ${isAddToCartDisabled
                            ? 'bg-gray-300 cursor-not-allowed'
                            : 'bg-black hover:bg-gray-800 shadow-lg'
                            }`}
                    >
                        {product.stock > 0
                            ? 'Buy Now'
                            : 'Out of Stock'}
                    </button>
                </div>
            </div>
        </div>
    );
};
