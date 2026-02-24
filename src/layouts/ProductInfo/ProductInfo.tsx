import React from 'react';
import { ClothingProduct, ComponentOverrides } from '../../types';

export interface ProductInfoProps extends ComponentOverrides {
    product: ClothingProduct;
}

export const ProductInfo: React.FC<ProductInfoProps> = ({ product, className = '' }) => {
    const { name, brand, price, discountPrice, currency, rating, reviewCount } = product;

    const formatPrice = (amount: number) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: currency,
        }).format(amount);
    };

    return (
        <div className={`space-y-2 mt-4 ${className}`.trim()}>
            <div className="flex justify-between items-start">
                <div>
                    <h2 className="text-sm font-medium text-gray-500 uppercase tracking-wide">{brand}</h2>
                    <h1 className="text-2xl font-bold text-gray-900 mt-1">{name}</h1>
                </div>

                {/* Rating Badge */}
                <div className="flex items-center gap-1 bg-gray-100 px-2 py-1 rounded-md" aria-label={`Rating: ${rating} out of 5 stars`}>
                    <span className="text-yellow-500" aria-hidden="true">★</span>
                    <span className="text-sm font-medium">{rating}</span>
                    <span className="text-xs text-gray-500">({reviewCount})</span>
                </div>
            </div>

            <div className="flex items-baseline gap-3 mt-2">
                {discountPrice ? (
                    <>
                        <span className="text-xl font-bold text-red-600">{formatPrice(discountPrice)}</span>
                        <span className="text-lg text-gray-400 line-through">{formatPrice(price)}</span>
                        <span className="text-sm font-medium text-green-600 bg-green-50 px-2 py-0.5 rounded">
                            {Math.round(((price - discountPrice) / price) * 100)}% OFF
                        </span>
                    </>
                ) : (
                    <span className="text-xl font-bold text-gray-900">{formatPrice(price)}</span>
                )}
            </div>
        </div>
    );
};
