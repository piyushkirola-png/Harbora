'use client';

import { useRef, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

interface BestPickItem {
    id: number;
    image: string;
    title: string;
    category: string;
    price: number;
    mrp: number;
    rating: number;
    slug: string;
}

const BEST_PICKS: BestPickItem[] = [
    {
        id: 1,
        image: '/assets/images/bestPicks/club-night.png',
        title: 'Midnight Club Oversized Shirt',
        category: 'Night Out',
        price: 1499,
        mrp: 2999,
        rating: 4.9,
        slug: 'midnight-club-oversized-shirt',
    },
    {
        id: 2,
        image: '/assets/images/bestPicks/green-cafe.jpg',
        title: 'Olive Cafe Relaxed Set',
        category: 'Co-ords',
        price: 1899,
        mrp: 3799,
        rating: 4.8,
        slug: 'olive-cafe-relaxed-set',
    },
    {
        id: 3,
        image: '/assets/images/bestPicks/loved-3.jpg',
        title: 'Sharp Maroon Formal Shirt',
        category: 'Formal',
        price: 1299,
        mrp: 2599,
        rating: 4.7,
        slug: 'sharp-maroon-formal-shirt',
    },
    {
        id: 4,
        image: '/assets/images/bestPicks/loved-5.jpg',
        title: 'Old Money White Shirt & Pant',
        category: 'Classic',
        price: 2199,
        mrp: 4299,
        rating: 4.9,
        slug: 'old-money-white-shirt-pant',
    },
    {
        id: 5,
        image: '/assets/images/bestPicks/simple-park.jpg',
        title: 'Everyday Navy Park Casual',
        category: 'Casual',
        price: 1199,
        mrp: 2399,
        rating: 4.6,
        slug: 'everyday-navy-park-casual',
    },
];

const BestPicks = () => {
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
        <section className="w-full bg-[#FAF8F5] py-12 md:py-16">
            <div className="mx-auto max-w-[1500px] px-4 sm:px-6">
                <div className="mb-8 flex items-end justify-between">
                    <div>
                        <h2 className="text-xl md:text-2xl font-normal uppercase tracking-wide text-foreground">
                            Best Picks by Customers
                        </h2>
                        <p className="mt-1 text-sm text-muted-foreground">
                            Most loved styles, handpicked by real Harbora shoppers
                        </p>
                    </div>
                </div>

                <div
                    ref={scrollRef}
                    className="flex gap-5 overflow-x-auto pb-2 select-none"
                    style={{
                        scrollbarWidth: 'none',
                        msOverflowStyle: 'none',
                        scrollSnapType: 'x proximity',
                        WebkitOverflowScrolling: 'touch',
                    }}
                >
                    {BEST_PICKS.map(item => (
                        <Link
                            key={item.id}
                            href={`/product/${item.slug}`}
                            onClick={handleItemClick}
                            draggable={false}
                            className="group relative flex-shrink-0 w-[240px] sm:w-[270px] lg:w-[290px] aspect-[3/4.3] overflow-hidden rounded-xl border border-border/70 bg-muted transition-all duration-300 hover:shadow-lg"
                            style={{ scrollSnapAlign: 'start' }}
                        >
                            {/* Full-bleed Image */}
                            <Image
                                src={item.image}
                                alt={item.title}
                                fill
                                draggable={false}
                                className="object-cover transition-transform duration-500 group-hover:scale-105"
                                sizes="(max-width: 640px) 240px, (max-width: 1024px) 270px, 290px"
                            />

                            {/* Category pill — top left */}
                            <span className="absolute left-3 top-3 z-10 rounded-full bg-white/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-primary backdrop-blur-sm">
                                {item.category}
                            </span>

                            {/* Rating pill — top right */}
                            <div className="absolute right-3 top-3 z-10 flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-xs font-bold text-foreground backdrop-blur-sm">
                                <Icon name="StarIcon" size={12} className="text-accent" variant="solid" />
                                <span>{item.rating}</span>
                            </div>

                            {/* Bottom overlay panel */}
                            <div className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-black/85 via-black/55 to-transparent p-4 pt-10">
                                <h3 className="text-sm md:text-base font-semibold text-white line-clamp-2 leading-snug">
                                    {item.title}
                                </h3>
                                <div className="mt-2 flex items-baseline gap-2">
                                    <span className="text-base md:text-lg font-bold text-white">
                                        ₹{item.price.toLocaleString('en-IN')}
                                    </span>
                                    <span className="text-xs text-white/70 line-through">
                                        ₹{item.mrp.toLocaleString('en-IN')}
                                    </span>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default BestPicks;