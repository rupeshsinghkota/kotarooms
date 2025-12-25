'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight, ImageIcon } from 'lucide-react';

interface ImageGalleryProps {
    images: string[];
    title: string;
}

export default function ImageGallery({ images, title }: ImageGalleryProps) {
    const [currentIndex, setCurrentIndex] = useState(0);

    // Fallback if no images
    if (!images || images.length === 0) {
        return (
            <div className="aspect-video bg-muted rounded-2xl flex items-center justify-center text-muted-foreground">
                <div className="flex flex-col items-center gap-2">
                    <ImageIcon className="h-10 w-10 opacity-50" />
                    <span className="text-sm">No Images Available</span>
                </div>
            </div>
        );
    }

    const scrollToImage = (index: number) => {
        const container = document.getElementById('gallery-container');
        if (container) {
            const width = container.offsetWidth;
            container.scrollTo({
                left: width * index,
                behavior: 'smooth'
            });
            setCurrentIndex(index);
        }
    };

    const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
        const container = e.currentTarget;
        const index = Math.round(container.scrollLeft / container.offsetWidth);
        setCurrentIndex(index);
    };

    return (
        <div className="space-y-4">
            {/* Main Carousel */}
            <div className="relative aspect-video bg-black rounded-2xl overflow-hidden group">
                <div
                    id="gallery-container"
                    className="flex w-full h-full overflow-x-auto snap-x snap-mandatory scrollbar-hide"
                    onScroll={handleScroll}
                    style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                >
                    {images.map((src, idx) => (
                        <div key={idx} className="w-full h-full flex-shrink-0 snap-center relative">
                            <img
                                src={src}
                                alt={`${title} - Photo ${idx + 1}`}
                                className="w-full h-full object-contain bg-black/90"
                            />
                        </div>
                    ))}
                </div>

                {/* Navigation Arrows (Desktop) */}
                {images.length > 1 && (
                    <>
                        <button
                            onClick={() => scrollToImage(Math.max(0, currentIndex - 1))}
                            className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/50 text-white hover:bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity disabled:opacity-0"
                            disabled={currentIndex === 0}
                        >
                            <ChevronLeft className="h-6 w-6" />
                        </button>
                        <button
                            onClick={() => scrollToImage(Math.min(images.length - 1, currentIndex + 1))}
                            className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/50 text-white hover:bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity disabled:opacity-0"
                            disabled={currentIndex === images.length - 1}
                        >
                            <ChevronRight className="h-6 w-6" />
                        </button>
                    </>
                )}

                {/* Badge Counter */}
                <div className="absolute bottom-4 right-4 bg-black/70 text-white text-xs font-bold px-3 py-1.5 rounded-full backdrop-blur-md">
                    {currentIndex + 1} / {images.length}
                </div>
            </div>

            {/* Thumbnail Strip */}
            {images.length > 1 && (
                <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                    {images.map((src, idx) => (
                        <button
                            key={idx}
                            onClick={() => scrollToImage(idx)}
                            className={`relative w-20 h-20 flex-shrink-0 rounded-lg overflow-hidden transition-all ${idx === currentIndex ? 'ring-2 ring-primary ring-offset-2' : 'opacity-70 hover:opacity-100'
                                }`}
                        >
                            <img
                                src={src}
                                alt={`Thumbnail ${idx + 1}`}
                                className="w-full h-full object-cover"
                            />
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}
