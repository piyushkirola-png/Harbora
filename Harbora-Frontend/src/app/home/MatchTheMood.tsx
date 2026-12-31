'use client';

import Image from 'next/image';
import Link from 'next/link';

interface MoodCard {
    id: number;
    title: string;
    slug: string;
    image: string;
}

const MOODS: MoodCard[] = [
    {
        id: 1,
        title: 'Winter Hoodie and Jackets',
        slug: 'hoodies',
        image: '/assets/images/mood/mood-1.webp',
    },
    {
        id: 2,
        title: 'Trendy Sweatshirts',
        slug: 'sweatshirts',
        image: '/assets/images/mood/mood-2.webp',
    },
    {
        id: 3,
        title: 'Everyday Basics',
        slug: 'casual',
        image: '/assets/images/mood/mood-3.webp',
    },
    {
        id: 4,
        title: 'Joggers & Pants',
        slug: 'joggers',
        image: '/assets/images/mood/mood-4.webp',
    },
];

const MatchTheMood = () => {
    return (
        <section className="w-full bg-white py-10 md:py-14">
            <div className="mx-auto max-w-[1450px] px-4 sm:px-6">
                {/* Heading */}
                <h2 className="mb-6 text-xl md:text-2xl font-normal uppercase tracking-wide text-foreground">
                    Match the Mood
                </h2>

                {/* 4 Cards Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    {MOODS.map(mood => (
                        <Link
                            key={mood.id}
                            href={`/products/${mood.slug}`}
                            className="group block border border-border/70 bg-white overflow-hidden transition-shadow duration-300 hover:shadow-md"
                        >
                            {/* Full Mood Image */}
                            <div className="relative w-full aspect-square overflow-hidden bg-muted">
                                <Image
                                    src={mood.image}
                                    alt={mood.title}
                                    fill
                                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                                />
                            </div>

                            {/* Label strip */}
                            <div className="flex items-center justify-between px-4 py-3">
                                <h3 className="text-sm md:text-base font-medium text-foreground leading-snug">
                                    {mood.title}
                                </h3>
                                <span className="text-xs md:text-sm text-foreground underline underline-offset-2 group-hover:text-primary transition-colors whitespace-nowrap ml-2">
                                    View all
                                </span>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default MatchTheMood;