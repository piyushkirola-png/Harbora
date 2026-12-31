'use client';

import { useRef, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

interface MostBoughtItem {
    id: number;
    image: string;
    title: string;
    price: number;
    mrp: number;
    rating: number;
    reviews: number;
    slug: string;
}

const MOST_BOUGHT: MostBoughtItem[] = [
    {
        id: 1,
        image: '/assets/images/bought/bought-1.jpg',
        title: 'Zebra Line Crossing Shirt',
        price: 1499,
        mrp: 2999,
        rating: 4.9,
        reviews: 120,
        slug: 'zebra-line-crossing-shirt',
    },
    {
        id: 2,
        image: '/assets/images/bought/bought-2.jpg',
        title: 'Men Bootcut Black Jeans',
        price: 1199,
        mrp: 2499,
        rating: 4.8,
        reviews: 96,
        slug: 'men-bootcut-black-jeans',
    },
    {
        id: 3,
        image: '/assets/images/bought/bought-3.jpg',
        title: 'Classic Blue Casual Shirt',
        price: 999,
        mrp: 1999,
        rating: 4.7,
        reviews: 84,
        slug: 'classic-blue-casual-shirt',
    },
    {
        id: 4,
        image: '/assets/images/bought/bought-4.jpg',
        title: 'Cream Pullover Hoodie',
        price: 1499,
        mrp: 2799,
        rating: 4.8,
        reviews: 64,
        slug: 'cream-pullover-hoodie',
    },
    {
        id: 5,
        image: '/assets/images/bought/bought-5.jpg',
        title: 'Mustard Long Coat Jacket',
        price: 1899,
        mrp: 3699,
        rating: 4.9,
        reviews: 42,
        slug: 'mustard-long-coat-jacket',
    },
    {
        id: 6,
        image: '/assets/images/bought/bought-6.jpg',
        title: 'Maroon Oversized Jacket',
        price: 1699,
        mrp: 3299,
        rating: 4.7,
        reviews: 58,
        slug: 'maroon-oversized-jacket',
    },
];

const MostBought = () => {
    const scrollRef = useRef<HTMLDivElement>(null);
    const draggingRef = useRef(false);
    const dragState = useRef({ startX: 0, startScrollLeft: 0, moved: false });

    useEffect(() => {
        const el = scrollRef.current;
        if (!el) return;

        const onMouseDown = (e: MouseEvent) => {
            draggingRef.current = true;
            dragState.current = {
                startX: e.pageX - el.offsetLeft,
                startScrollLeft: el.scrollLeft,
                moved: false,
            };
            el.style.cursor = 'grabbing';
        };

        const onMouseMove = (e: MouseEvent) => {
            if (!draggingRef.current) return;
            e.preventDefault();
            const x = e.pageX - el.offsetLeft;
            const walk = x - dragState.current.startX;
            if (Math.abs(walk) > 5) dragState.current.moved = true;
            el.scrollLeft = dragState.current.startScrollLeft - walk;
        };

        const onMouseUp = () => {
            draggingRef.current = false;
            el.style.cursor = 'grab';
        };

        el.style.cursor = 'grab';
        el.addEventListener('mousedown', onMouseDown);
        window.addEventListener('mousemove', onMouseMove);
        window.addEventListener('mouseup', onMouseUp);

        return () => {
            el.removeEventListener('mousedown', onMouseDown);
            window.removeEventListener('mousemove', onMouseMove);
            window.removeEventListener('mouseup', onMouseUp);
        };
    }, []);

    const handleItemClick = (e: React.MouseEvent) => {
        if (dragState.current.moved) {
            e.preventDefault();
            e.stopPropagation();
            dragState.current.moved = false;
        }
    };

    return (
        <section className="w-full bg-white py-10 md:py-14">
            <div className="mx-auto max-w-[1500px] px-4 sm:px-6">
                <h2 className="mb-6 text-xl md:text-2xl font-normal uppercase tracking-wide text-foreground">
                    Most Bought
                </h2>

                <div
                    ref={scrollRef}
                    className="flex gap-4 overflow-x-auto pb-2 select-none"
                    style={{
                        scrollbarWidth: 'none',
                        msOverflowStyle: 'none',
                        scrollSnapType: 'x proximity',
                        WebkitOverflowScrolling: 'touch',
                    }}
                >
                    {MOST_BOUGHT.map(item => {
                        const off = item.mrp - item.price;
                        return (
                            <Link
                                key={item.id}
                                href={`/product/${item.slug}`}
                                onClick={handleItemClick}
                                draggable={false}
                                className="group flex-shrink-0 w-[230px] sm:w-[260px] lg:w-[285px] border border-border bg-white transition-shadow duration-300 hover:shadow-md"
                                style={{ scrollSnapAlign: 'start' }}
                            >
                                {/* Image */}
                                <div className="relative aspect-[4/5] w-full overflow-hidden bg-muted">
                                    <Image
                                        src={item.image}
                                        alt={item.title}
                                        fill
                                        draggable={false}
                                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                                        sizes="(max-width: 640px) 230px, (max-width: 1024px) 260px, 285px"
                                    />

                                    {/* BESTSELLER badge — top left */}
                                    <span className="absolute left-2 top-2 z-10 bg-accent px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-primary">
                                        Bestseller
                                    </span>

                                    {/* Rating pill — bottom left */}
                                    <div className="absolute bottom-2 left-2 z-10 flex items-center gap-1 rounded-sm bg-white px-2 py-0.5 text-[11px] font-semibold text-foreground shadow-sm">
                                        <Icon name="StarIcon" size={12} className="text-accent" variant="solid" />
                                        <span>{item.rating}</span>
                                        <span className="text-muted-foreground">|</span>
                                        <span className="text-muted-foreground">{item.reviews}</span>
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="p-3">
                                    <h3 className="text-sm font-medium text-foreground line-clamp-1 group-hover:text-primary transition-colors">
                                        {item.title}
                                    </h3>
                                    <div className="mt-1.5 flex items-baseline gap-2 flex-wrap">
                                        <span className="text-base font-bold text-foreground">
                                            ₹{item.price.toLocaleString('en-IN')}
                                        </span>
                                        <span className="text-xs text-muted-foreground line-through">
                                            ₹{item.mrp.toLocaleString('en-IN')}
                                        </span>
                                        {off > 0 && (
                                            <span className="text-xs font-semibold text-success">
                                                ₹{off.toLocaleString('en-IN')} OFF
                                            </span>
                                        )}
                                    </div>
                                </div>
                            </Link>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default MostBought;