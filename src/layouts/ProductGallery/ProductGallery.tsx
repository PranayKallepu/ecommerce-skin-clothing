import React, { useState } from 'react';
import { ComponentOverrides } from '../../types';

export interface ProductGalleryProps extends ComponentOverrides {
    images: string[];
    productName: string;
}

export const ProductGallery: React.FC<ProductGalleryProps> = ({ images, productName, className = '' }) => {
    const [currentIndex, setCurrentIndex] = useState(0);

    if (!images || images.length === 0) {
        return <div className={`w-full h-96 bg-gray-200 flex items-center justify-center text-gray-500 rounded-lg ${className}`.trim()}>No Image</div>;
    }

    const nextImage = () => {
        setCurrentIndex((prev) => (prev + 1) % images.length);
    };

    const prevImage = () => {
        setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
    };

    return (
        <div className={`relative w-full aspect-[3/4] overflow-hidden bg-gray-100 rounded-lg ${className}`.trim()}>
            <img
                src={images[currentIndex]}
                alt={`${productName} - View ${currentIndex + 1}`}
                className="w-full h-full object-cover object-center"
            />

            {images.length > 1 && (
                <>
                    <button
                        onClick={prevImage}
                        className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 p-2 rounded-full shadow-md hover:bg-white transition-colors focus:outline-none focus:ring-2 focus:ring-black"
                        aria-label="Previous image"
                    >
                        ←
                    </button>
                    <button
                        onClick={nextImage}
                        className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 p-2 rounded-full shadow-md hover:bg-white transition-colors focus:outline-none focus:ring-2 focus:ring-black"
                        aria-label="Next image"
                    >
                        →
                    </button>

                    <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2">
                        {images.map((_, idx) => (
                            <button
                                key={idx}
                                onClick={() => setCurrentIndex(idx)}
                                className={`w-2 h-2 rounded-full transition-all focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-black ${idx === currentIndex ? 'bg-black w-4' : 'bg-gray-400'
                                    }`}
                                aria-label={`Go to image ${idx + 1}`}
                            />
                        ))}
                    </div>
                </>
            )}
        </div>
    );
};
