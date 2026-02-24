import React, { useState } from 'react';
import { ClothingProduct, ClothingSize, ComponentOverrides } from '../../types';
import { SizeChart } from '../SizeChart/SizeChart';

export interface VariantSelectorProps extends ComponentOverrides {
    product: ClothingProduct;
    selectedSize: ClothingSize | null;
    selectedColor: string | null;
    onSizeSelect: (size: ClothingSize) => void;
    onColorSelect: (color: string) => void;
}

export const VariantSelector: React.FC<VariantSelectorProps> = ({
    product,
    selectedSize,
    selectedColor,
    onSizeSelect,
    onColorSelect,
    className = '',
}) => {
    const { sizes, colors, description, material, fit, gender } = product;
    const [showSizeChart, setShowSizeChart] = useState(false);

    return (
        <div className={`space-y-6 mt-6 ${className}`.trim()}>
            <SizeChart isOpen={showSizeChart} onClose={() => setShowSizeChart(false)} />

            {/* Colors */}
            <div>
                <h3 className="text-sm font-medium text-gray-900 mb-3">Color</h3>
                <div className="flex flex-wrap gap-3">
                    {colors.map((color) => (
                        <button
                            key={color}
                            onClick={() => onColorSelect(color)}
                            className={`w-10 h-10 rounded-full border-2 flex items-center justify-center transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-900 ${selectedColor === color ? 'border-black scale-110' : 'border-transparent hover:scale-105'
                                }`}
                            style={{ backgroundColor: color }}
                            aria-label={`Select color ${color}`}
                        >
                            {selectedColor === color && (
                                <span className="block w-2 h-2 bg-white rounded-full shadow-sm" />
                            )}
                        </button>
                    ))}
                </div>
            </div>

            {/* Sizes */}
            <div>
                <div className="flex justify-between items-center mb-3">
                    <h3 className="text-sm font-medium text-gray-900">Size</h3>
                    <button
                        onClick={() => setShowSizeChart(true)}
                        className="text-xs text-blue-600 underline hover:text-blue-800"
                    >
                        Size Chart
                    </button>
                </div>
                <div className="grid grid-cols-4 gap-2">
                    {sizes.map((size) => (
                        <button
                            key={size}
                            onClick={() => onSizeSelect(size)}
                            className={`py-2 text-sm font-medium rounded-md border transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-900 ${selectedSize === size
                                    ? 'bg-black text-white border-black'
                                    : 'bg-white text-gray-900 border-gray-200 hover:border-gray-900'
                                }`}
                        >
                            {size}
                        </button>
                    ))}
                </div>
            </div>

            {/* Details Accordion style or simple list */}
            <div className="pt-4 border-t border-gray-100 space-y-3">
                <p className="text-gray-600 text-sm leading-relaxed">{description}</p>

                <div className="grid grid-cols-2 gap-4 text-xs text-gray-500 mt-4 bg-gray-50 p-3 rounded-lg">
                    <div>
                        <span className="block font-medium text-gray-900">Material</span>
                        {material}
                    </div>
                    <div>
                        <span className="block font-medium text-gray-900">Fit</span>
                        {fit}
                    </div>
                    <div>
                        <span className="block font-medium text-gray-900">Gender</span>
                        {gender}
                    </div>
                </div>
            </div>
        </div>
    );
};
