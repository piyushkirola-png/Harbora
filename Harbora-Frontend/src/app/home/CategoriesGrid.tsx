'use client';

import Image from 'next/image';
import Link from 'next/link';

interface CategoryItem {
    id: number;
    name: string;
    slug: string;
    image: string;
}

const CATEGORIES: CategoryItem[] = [
    { id: 1, name: 'Hoodies', slug: 'hoodies', image: '/assets/images/category/hoodies.avif' },
    { id: 2, name: 'Sweatshirts', slug: 'sweatshirts', image: '/assets/images/category/sweatshirts.avif' },
    { id: 3, name: 'Jackets', slug: 'jackets', image: '/assets/images/category/jackets.avif' },
    { id: 4, name: 'Heavy Duty', slug: 'heavyduty', image: '/assets/images/category/heavyduty.avif' },
    { id: 5, name: 'Co-ords', slug: 'co-ords', image: '/assets/images/category/co-ords.avif' },
    { id: 6, name: 'Joggers', slug: 'joggers', image: '/assets/images/category/joggers.avif' },
    { id: 7, name: 'Pants', slug: 'pants', image: '/assets/images/category/pants.avif' },
    { id: 8, name: 'Everyday Basics', slug: 'casual', image: '/assets/images/category/casual.avif' },
    { id: 9, name: 'Women Collection', slug: 'women-shirt', image: '/assets/images/category/women-shirt.avif' },
    { id: 10, name: 'Travel Essentials', slug: 'travel', image: '/assets/images/category/travel.avif' },
    { id: 11, name: 'Polos', slug: 'polo', image: '/assets/images/category/polo.avif' },
    { id: 12, name: 'Shirts', slug: 'men-shirt', image: '/assets/images/category/men-shirt.avif' },
];

const CategoriesGrid = () => {
    return (
        <section className="w-full bg-white py-12 md:py-16">
            <div className="mx-auto max-w-[1350px] px-4 sm:px-6">
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-x-6 gap-y-12">
                    {CATEGORIES.map(cat => (
                        <Link
                            key={cat.id}
                            href={`/products/${cat.slug}`}
                            className="group flex flex-col items-center text-center"
                        >
                            {/* Image */}
                            <div className="relative w-full aspect-square max-w-[170px] flex items-center justify-center overflow-hidden transition-transform duration-300 group-hover:scale-105">
                                <Image
                                    src={cat.image}
                                    alt={cat.name}
                                    fill
                                    className="object-contain"
                                    sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 16vw"
                                />
                            </div>

                            {/* Label */}
                            <h3 className="mt-3 text-base md:text-lg font-medium text-foreground leading-snug group-hover:text-primary transition-colors">
                                {cat.name}
                            </h3>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default CategoriesGrid;