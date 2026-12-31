'use client';

import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import Link from 'next/link';

interface Slide {
    id: number;
    image: string;
    alt: string;
    link: string;
}

const slides: Slide[] = [
    { id: 1, image: '/assets/images/hero-banner/hero-banner-1.webp', alt: 'Harbora Banner 1', link: '/products' },
    { id: 2, image: '/assets/images/hero-banner/hero-banner-2.webp', alt: 'Harbora Banner 2', link: '/products' },
    { id: 3, image: '/assets/images/hero-banner/hero-banner-3.webp', alt: 'Harbora Banner 3', link: '/products' },
    { id: 4, image: '/assets/images/hero-banner/hero-banner-4.webp', alt: 'Harbora Banner 4', link: '/products' },
    { id: 5, image: '/assets/images/hero-banner/hero-banner-5.webp', alt: 'Harbora Banner 5', link: '/products' },
    { id: 6, image: '/assets/images/hero-banner/hero-banner-6.webp', alt: 'Harbora Banner 6', link: '/products' },
    { id: 7, image: '/assets/images/hero-banner/hero-banner-7.webp', alt: 'Harbora Banner 7', link: '/products' },
];

const AUTO_PLAY_MS = 4500;

const HeroSlider = () => {
    const [current, setCurrent] = useState(0);

    const goTo = useCallback(
        (index: number) => setCurrent(((index % slides.length) + slides.length) % slides.length),
        []
    );

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrent((c) => (c + 1) % slides.length);
        }, AUTO_PLAY_MS);
        return () => clearInterval(timer);
    }, []);

    return (
        <section className="relative w-full overflow-hidden bg-primary">
            <div className="relative w-full">
                {slides.map((slide, i) => (
                    <div
                        key={slide.id}
                        className={`transition-opacity duration-700 ${i === current
                                ? 'relative z-10 opacity-100'
                                : 'absolute inset-0 z-0 opacity-0 pointer-events-none'
                            }`}
                    >
                        <Link href={slide.link} className="relative block w-full cursor-pointer">
                            <Image
                                src={slide.image}
                                alt={slide.alt}
                                width={1920}
                                height={800}
                                priority={i === 0}
                                className="block w-full h-auto"
                                sizes="100vw"
                            />
                        </Link>
                    </div>
                ))}

                {/* Dots (no arrows per requirement) */}
                <div className="absolute bottom-3 sm:bottom-5 left-1/2 -translate-x-1/2 z-30 flex items-center gap-1.5 sm:gap-2">
                    {slides.map((_, i) => (
                        <button
                            key={i}
                            onClick={() => goTo(i)}
                            aria-label={`Go to slide ${i + 1}`}
                            className={`transition-all duration-300 rounded-full ${i === current
                                    ? 'w-5 sm:w-7 h-1.5 bg-accent'
                                    : 'w-1.5 h-1.5 bg-white/60 hover:bg-white'
                                }`}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default HeroSlider;