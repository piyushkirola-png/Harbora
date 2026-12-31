'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

interface ArrivalItem {
    id: number;
    image: string;
    title: string;
    price: number;
    mrp: number;
    slug: string;
}

const ARRIVALS: ArrivalItem[] = [
    { id: 1, image: '/assets/images/arrivals/black-formal.jpg', title: 'Black Formal Shirt Set', price: 1499, mrp: 3499, slug: 'black-formal-shirt-set' },
    { id: 2, image: '/assets/images/arrivals/men-hoodie.png', title: 'Oversized Grey Hoodie', price: 1499, mrp: 2999, slug: 'oversized-grey-hoodie' },
    { id: 3, image: '/assets/images/arrivals/men-jacket.webp', title: 'Black Medium Bubble Jacket', price: 1899, mrp: 5499, slug: 'black-medium-bubble-jacket' },
    { id: 4, image: '/assets/images/arrivals/white-formal.jpg', title: 'Crisp White Formal Shirt', price: 1299, mrp: 2499, slug: 'crisp-white-formal-shirt' },
    { id: 5, image: '/assets/images/arrivals/white-women.webp', title: 'Ivory Minimal Women Top', price: 1199, mrp: 2299, slug: 'ivory-minimal-women-top' },
    { id: 6, image: '/assets/images/arrivals/women-hoodie.jpg', title: 'Street Style Women Hoodie', price: 1599, mrp: 2999, slug: 'street-style-women-hoodie' },
    { id: 7, image: '/assets/images/arrivals/women-jacket.webp', title: 'Urban Layer Women Jacket', price: 2199, mrp: 3999, slug: 'urban-layer-women-jacket' },
];

const TRUST_ITEMS = [
    { icon: 'TruckIcon', label: 'Free Shipping above ₹999' },
    { icon: 'ArrowPathIcon', label: '7-Day Easy Returns' },
    { icon: 'WalletIcon', label: 'COD Available' },
    { icon: 'ShieldCheckIcon', label: 'Secure Payments' },
];

const NewArrivalsSection = () => {
    const [active, setActive] = useState(2);
    const total = ARRIVALS.length;

    const goPrev = () => setActive(prev => (prev - 1 + total) % total);
    const goNext = () => setActive(prev => (prev + 1) % total);

    const getOffset = (index: number) => {
        let diff = index - active;
        if (diff > total / 2) diff -= total;
        if (diff < -total / 2) diff += total;
        return diff;
    };

    const activeItem = ARRIVALS[active];

    return (
        <section className="w-full bg-white py-12 md:py-16 overflow-hidden">
            <div className="mx-auto max-w-[1500px] px-4 sm:px-6">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                    {/* LEFT TEXT COLUMN */}
                    <div className="lg:col-span-3 lg:pl-4">
                        <h2 className="font-heading text-3xl md:text-4xl font-extrabold tracking-tight text-foreground">
                            NEW ARRIVALS <span className="ml-1">🔥</span>
                        </h2>
                        <p className="mt-3 text-base md:text-lg text-foreground/80 leading-relaxed">
                            Fresh styles. Premium Quality.
                            <br />
                            Just in.
                        </p>
                        <div className="mt-6">
                            <Link
                                href="/products"
                                className="inline-block text-base md:text-lg font-medium text-foreground underline underline-offset-4 hover:text-primary transition-colors"
                            >
                                View all
                            </Link>
                        </div>
                    </div>

                    {/* RIGHT COVERFLOW CAROUSEL */}
                    <div className="lg:col-span-9 relative">
                        <div className="relative w-full h-[340px] sm:h-[420px] md:h-[480px] flex items-center justify-center">
                            {ARRIVALS.map((item, index) => {
                                const offset = getOffset(index);
                                const isActive = offset === 0;
                                const isLeft = offset === -1;
                                const isRight = offset === 1;
                                const isFarLeft = offset === -2;
                                const isFarRight = offset === 2;

                                if (Math.abs(offset) > 2) return null;

                                let className = '';
                                let style: React.CSSProperties = {};

                                if (isActive) {
                                    className = 'z-30 opacity-100';
                                    style = {
                                        width: 'clamp(240px, 30vw, 340px)',
                                        height: 'clamp(320px, 40vw, 440px)',
                                        transform: 'translateX(20%)',
                                    };
                                } else if (isLeft) {
                                    className = 'z-20 opacity-70';
                                    style = {
                                        width: 'clamp(190px, 23vw, 260px)',
                                        height: 'clamp(260px, 30vw, 340px)',
                                        transform: 'translateX(-30%)',
                                    };
                                } else if (isRight) {
                                    className = 'z-10 opacity-60';
                                    style = {
                                        width: 'clamp(190px, 23vw, 260px)',
                                        height: 'clamp(260px, 30vw, 340px)',
                                        transform: 'translateX(70%)',
                                    };
                                } else if (isFarLeft) {
                                    className = 'z-0 opacity-30';
                                    style = {
                                        width: 'clamp(160px, 20vw, 220px)',
                                        height: 'clamp(220px, 26vw, 290px)',
                                        transform: 'translateX(-75%)',
                                    };
                                } else if (isFarRight) {
                                    className = 'z-0 opacity-30';
                                    style = {
                                        width: 'clamp(160px, 20vw, 220px)',
                                        height: 'clamp(220px, 26vw, 290px)',
                                        transform: 'translateX(115%)',
                                    };
                                }

                                return (
                                    <Link
                                        key={item.id}
                                        href={`/product/${item.slug}`}
                                        onClick={() => setActive(index)}
                                        className={`absolute rounded-md overflow-hidden bg-muted shadow-md cursor-pointer transition-all duration-500 ease-out select-none ${className}`}
                                        style={style}
                                    >
                                        <Image
                                            src={item.image}
                                            alt={item.title}
                                            fill
                                            className="object-cover"
                                            sizes="(max-width: 768px) 280px, 340px"
                                        />
                                        {!isActive && <div className="absolute inset-0 bg-white/20" />}
                                    </Link>
                                );
                            })}

                            {/* LEFT ARROW */}
                            <button
                                type="button"
                                onClick={goPrev}
                                aria-label="Previous"
                                className="absolute left-[4%] sm:left-[8%] md:left-[10%] top-1/2 -translate-y-1/2 z-40 flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-md bg-white shadow-md border border-border/70 hover:bg-primary hover:text-white transition-colors"
                            >
                                <Icon name="ChevronLeftIcon" size={20} className="text-foreground" />
                            </button>

                            {/* RIGHT ARROW */}
                            <button
                                type="button"
                                onClick={goNext}
                                aria-label="Next"
                                className="absolute right-[2%] sm:right-[4%] md:right-[6%] top-1/2 -translate-y-1/2 z-40 flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-md bg-white shadow-md border border-border/70 hover:bg-primary hover:text-white transition-colors"
                            >
                                <Icon name="ChevronRightIcon" size={20} className="text-foreground" />
                            </button>
                        </div>

                        {/* ACTIVE PRODUCT TITLE + PRICE */}
                        <div className="mt-4 text-center">
                            <Link href={`/product/${activeItem.slug}`}>
                                <h3 className="font-serif text-base sm:text-lg md:text-xl font-medium text-foreground line-clamp-1 hover:text-primary transition-colors">
                                    {activeItem.title}
                                </h3>
                            </Link>
                            <div className="mt-1 flex items-center justify-center gap-2">
                                <span className="text-base md:text-lg font-bold text-foreground">
                                    ₹{activeItem.price.toLocaleString('en-IN')}
                                </span>
                                <span className="text-sm text-muted-foreground line-through">
                                    ₹{activeItem.mrp.toLocaleString('en-IN')}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* TRUST STRIP */}
            <div className="mt-12 px-2 sm:px-4">
                <div className="mx-auto max-w-[1400px] bg-[#F5F3EF] rounded-md">
                    <div className="grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 divide-x divide-border/70">
                        {TRUST_ITEMS.map(item => (
                            <div
                                key={item.label}
                                className="flex items-center justify-center gap-3 py-6 md:py-7 px-2"
                            >
                                <Icon name={item.icon} size={30} className="text-foreground flex-shrink-0" />
                                <span className="text-sm md:text-base font-medium text-foreground">
                                    {item.label}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default NewArrivalsSection;