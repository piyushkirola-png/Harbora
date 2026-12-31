'use client';

import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

interface ProductItem {
    id: number;
    image: string;
    title: string;
    category: string;
    price: number;
    mrp: number;
    rating: number;
    reviews: number;
    slug: string;
}

const PRODUCTS: ProductItem[] = [
    {
        id: 1,
        image: '/assets/images/products/product-1.jpg',
        title: 'Denim Shirt & Jeans Set',
        category: 'Denim',
        price: 1899,
        mrp: 3799,
        rating: 4.8,
        reviews: 96,
        slug: 'denim-shirt-jeans-set',
    },
    {
        id: 2,
        image: '/assets/images/products/product-2.webp',
        title: 'Cream Casual Shirt',
        category: 'Shirts',
        price: 1299,
        mrp: 2499,
        rating: 4.7,
        reviews: 84,
        slug: 'cream-casual-shirt',
    },
    {
        id: 3,
        image: '/assets/images/products/product-3.webp',
        title: 'Classic White Shirt',
        category: 'Shirts',
        price: 1199,
        mrp: 2299,
        rating: 4.6,
        reviews: 72,
        slug: 'classic-white-shirt',
    },
    {
        id: 4,
        image: '/assets/images/products/product-4.jpg',
        title: 'Dark Blue Casual Shirt',
        category: 'Shirts',
        price: 1399,
        mrp: 2699,
        rating: 4.8,
        reviews: 68,
        slug: 'dark-blue-casual-shirt',
    },
    {
        id: 5,
        image: '/assets/images/products/product-5.jpg',
        title: 'White Cream Full Co-ord Set',
        category: 'Co-ords',
        price: 2499,
        mrp: 4599,
        rating: 4.9,
        reviews: 54,
        slug: 'white-cream-full-co-ord-set',
    },
    {
        id: 6,
        image: '/assets/images/products/product-6.jpg',
        title: 'Maroon Party Dress',
        category: 'Dresses',
        price: 2199,
        mrp: 4199,
        rating: 4.8,
        reviews: 62,
        slug: 'maroon-party-dress',
    },
    {
        id: 7,
        image: '/assets/images/products/product-7.webp',
        title: 'Chocolate Evening Dress',
        category: 'Dresses',
        price: 2299,
        mrp: 4399,
        rating: 4.7,
        reviews: 48,
        slug: 'chocolate-evening-dress',
    },
    {
        id: 8,
        image: '/assets/images/products/product-8.jpg',
        title: 'Maroon Cotton T-Shirt',
        category: 'T-Shirts',
        price: 799,
        mrp: 1599,
        rating: 4.6,
        reviews: 110,
        slug: 'maroon-cotton-tshirt',
    },
    {
        id: 9,
        image: '/assets/images/products/product-9.jpg',
        title: 'Dark Grey Formal Blazer',
        category: 'Blazers',
        price: 3299,
        mrp: 5999,
        rating: 4.9,
        reviews: 44,
        slug: 'dark-grey-formal-blazer',
    },
    {
        id: 10,
        image: '/assets/images/products/product-10.jpg',
        title: 'Crisp White Formal Shirt',
        category: 'Shirts',
        price: 1299,
        mrp: 2499,
        rating: 4.7,
        reviews: 88,
        slug: 'crisp-white-formal-shirt',
    },
    {
        id: 11,
        image: '/assets/images/products/product-11.png',
        title: 'Dark Red Evening Dress',
        category: 'Dresses',
        price: 2399,
        mrp: 4599,
        rating: 4.8,
        reviews: 56,
        slug: 'dark-red-evening-dress',
    },
    {
        id: 12,
        image: '/assets/images/products/product-12.webp',
        title: 'Red Check Casual Shirt',
        category: 'Shirts',
        price: 1199,
        mrp: 2299,
        rating: 4.7,
        reviews: 74,
        slug: 'red-check-casual-shirt',
    },
    {
        id: 13,
        image: '/assets/images/products/product-13.jpg',
        title: 'Navy Blue Formal Blazer',
        category: 'Blazers',
        price: 3499,
        mrp: 6299,
        rating: 4.9,
        reviews: 40,
        slug: 'navy-blue-formal-blazer',
    },
    {
        id: 14,
        image: '/assets/images/products/product-14.jpg',
        title: 'Classic White T-Shirt',
        category: 'T-Shirts',
        price: 749,
        mrp: 1499,
        rating: 4.6,
        reviews: 120,
        slug: 'classic-white-tshirt',
    },
    {
        id: 15,
        image: '/assets/images/products/product-15.jpg',
        title: 'Black Essential Top',
        category: 'Tops',
        price: 899,
        mrp: 1799,
        rating: 4.7,
        reviews: 92,
        slug: 'black-essential-top',
    },
    {
        id: 16,
        image: '/assets/images/products/product-16.jpg',
        title: 'Chocolate Stripe Top',
        category: 'Tops',
        price: 1099,
        mrp: 2199,
        rating: 4.6,
        reviews: 68,
        slug: 'chocolate-stripe-top',
    },
    {
        id: 17,
        image: '/assets/images/products/product-17.jpg',
        title: 'Pink Stripe Casual Top',
        category: 'Tops',
        price: 999,
        mrp: 1999,
        rating: 4.7,
        reviews: 76,
        slug: 'pink-stripe-casual-top',
    },
    {
        id: 18,
        image: '/assets/images/products/product-18.jpg',
        title: 'Pink Cozy Sweater',
        category: 'Winterwear',
        price: 1699,
        mrp: 3299,
        rating: 4.8,
        reviews: 52,
        slug: 'pink-cozy-sweater',
    },
    {
        id: 19,
        image: '/assets/images/products/product-19.jpg',
        title: 'Black Hoodie Jacket',
        category: 'Hoodies',
        price: 1899,
        mrp: 3699,
        rating: 4.8,
        reviews: 64,
        slug: 'black-hoodie-jacket',
    },
    {
        id: 20,
        image: '/assets/images/products/product-20.jpg',
        title: 'Blue Classic Denim Jeans',
        category: 'Denim',
        price: 1599,
        mrp: 2999,
        rating: 4.7,
        reviews: 80,
        slug: 'blue-classic-denim-jeans',
    },
];

const ProductGrid20 = () => {
    return (
        <section className="w-full bg-white py-10 md:py-14">
            <div className="mx-auto max-w-[1500px] px-4 sm:px-6">
                <h2 className="mb-6 text-xl md:text-2xl font-normal uppercase tracking-wide text-foreground">
                    Explore All Products
                </h2>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5">
                    {PRODUCTS.map(item => {
                        const off = item.mrp - item.price;
                        return (
                            <Link
                                key={item.id}
                                href={`/product/${item.slug}`}
                                className="group block border border-border bg-white transition-shadow duration-300 hover:shadow-md"
                            >
                                {/* Image */}
                                <div className="relative aspect-[4/5] w-full overflow-hidden bg-muted">
                                    <Image
                                        src={item.image}
                                        alt={item.title}
                                        fill
                                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                                        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                                    />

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
                                    <p className="text-[11px] uppercase tracking-wider text-muted-foreground">
                                        {item.category}
                                    </p>
                                    <h3 className="mt-1 text-sm font-medium text-foreground line-clamp-1 group-hover:text-primary transition-colors">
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

export default ProductGrid20;