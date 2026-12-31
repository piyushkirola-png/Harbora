'use client';

import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

interface ReviewCard {
    id: number;
    category: string;
    quote: string;
    reviewer: string;
    productImage: string;
    hasReadMore?: boolean;
}

const REVIEWS: ReviewCard[] = [
    {
        id: 1,
        category: 'T-shirts',
        quote: 'Lovely fitting and unique color of T-Shirt',
        reviewer: 'Paritosh Bhatia',
        productImage: '/assets/images/products/product-2.webp',
    },
    {
        id: 2,
        category: 'Travel Pants',
        quote: 'Absolutely loving these Arctic Wolf Color Joggers! The fabric quality is...',
        reviewer: 'Tirth Vagadiya',
        productImage: '/assets/images/products/product-5.jpg',
        hasReadMore: true,
    },
    {
        id: 3,
        category: 'Denim Shirt',
        quote: 'The set is all good to love.',
        reviewer: 'Jatinbhai Parmar',
        productImage: '/assets/images/products/product-4.jpg',
    },
    {
        id: 4,
        category: 'Sweater',
        quote: 'Super soft fleece, true to size, and the color looks even better in person.',
        reviewer: 'Aarav Mehta',
        productImage: '/assets/images/products/product-18.jpg',
    },
    {
        id: 5,
        category: 'Shirts',
        quote: 'Breathable fabric, crisp look. Wore it all day and stayed comfortable.',
        reviewer: 'Rohan Kapoor',
        productImage: '/assets/images/products/product-14.jpg',
    },
    {
        id: 6,
        category: 'Hoodies',
        quote: 'Great stretch and clean stitching. Ordered a second pair right away.',
        reviewer: 'Kabir Singh',
        productImage: '/assets/images/bought/bought-6.jpg',
    },
];

const EditorialBanners = () => {
    return (
        <section className="w-full bg-white py-10 md:py-14">
            <div className="mx-auto max-w-[1450px] px-4 sm:px-6 space-y-6">

                {/* 1st Editorial Image Banner — full natural ratio, no zoom/crop */}
                <Link
                    href="/products"
                    className="group block relative w-full overflow-hidden rounded-sm"
                >
                    <Image
                        src="/assets/images/editorialBanners/banner.webp"
                        alt="Harbora Editorial Banner"
                        width={1920}
                        height={800}
                        className="block w-full h-auto"
                        sizes="100vw"
                        priority
                    />
                </Link>

                {/* 2nd Editorial Image Banner — full natural ratio, no zoom/crop */}
                <Link
                    href="/products"
                    className="group block relative w-full overflow-hidden rounded-sm"
                >
                    <Image
                        src="/assets/images/editorialBanners/strip.webp"
                        alt="Harbora Strip Banner"
                        width={1920}
                        height={800}
                        className="block w-full h-auto"
                        sizes="100vw"
                    />
                </Link>

                {/* 3rd Block — 6 Review Cards */}
                <div className="pt-2">
                    <h2 className="mb-5 text-xl md:text-2xl font-normal uppercase tracking-wide text-foreground">
                        What Customers Are Saying
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                        {REVIEWS.map(review => (
                            <div
                                key={review.id}
                                className="flex flex-col justify-between bg-[#141414] text-white p-5 min-h-[200px] relative"
                            >
                                <div>
                                    <span className="inline-block rounded bg-white/15 px-2.5 py-1 text-xs font-semibold text-white">
                                        {review.category}
                                    </span>

                                    <div className="mt-3 flex items-center gap-0.5">
                                        {[...Array(5)].map((_, i) => (
                                            <Icon
                                                key={i}
                                                name="StarIcon"
                                                size={14}
                                                variant="solid"
                                                className="text-white"
                                            />
                                        ))}
                                    </div>

                                    <p className="mt-2 text-sm md:text-[15px] leading-snug text-white/95 line-clamp-3">
                                        {review.quote}
                                    </p>

                                    {review.hasReadMore && (
                                        <button
                                            type="button"
                                            className="mt-2 text-xs text-white/70 underline underline-offset-2 hover:text-white transition-colors"
                                        >
                                            Read more
                                        </button>
                                    )}
                                </div>

                                <div className="mt-4 flex items-end justify-between gap-3">
                                    <p className="text-xs md:text-sm text-white/85">- {review.reviewer}</p>

                                    <div className="relative h-14 w-14 flex-shrink-0 overflow-hidden border border-white/40 bg-white/10">
                                        <Image
                                            src={review.productImage}
                                            alt={review.category}
                                            fill
                                            className="object-cover"
                                            sizes="56px"
                                        />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
};

export default EditorialBanners;