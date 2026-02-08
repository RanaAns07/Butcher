"use client";

import Image from "next/image";
import Link from "next/link";
import { useStore } from "@/context/StoreContext";

interface Category {
    id: string;
    title: string;
    titleKey: string;
    image: string;
    href: string;
}

const categories: Category[] = [
    {
        id: "beef",
        title: "Beef Meat",
        titleKey: "beefMeat",
        image: "/beef-category.jpg",
        href: "/category/beef",
    },
    {
        id: "lamb",
        title: "Lamb Meat",
        titleKey: "lambMeat",
        image: "/lamb-category.jpg",
        href: "/category/lamb",
    },
    {
        id: "poultry",
        title: "Fresh Poultry",
        titleKey: "freshPoultry",
        image: "/poultry-category.jpg",
        href: "/category/poultry",
    },
    {
        id: "carcasses",
        title: "Fresh Whole Carcasses",
        titleKey: "freshCarcasses",
        image: "/carcass-category.jpg",
        href: "/category/carcasses",
    },
    {
        id: "meatbox",
        title: "Meat Box Collection",
        titleKey: "meatBoxCollection",
        image: "/meatbox-category.jpg",
        href: "/category/meatbox",
    },
    {
        id: "marinated",
        title: "Marinated Meat Selection",
        titleKey: "marinatedMeat",
        image: "/marinated-category.jpg",
        href: "/category/marinated",
    },
];

const CategoryGrid = () => {
    const { t, language } = useStore();
    const isRTL = language === "ar";

    return (
        <div className="w-full bg-[#FAFAFA] py-16 px-4">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className={`text-center mb-12 ${isRTL ? "text-right" : ""}`}>
                    <h2 className="text-4xl md:text-5xl font-bold text-[var(--secondary-black)] mb-3">
                        {t("shopByCategory")}
                    </h2>
                    <p className="text-gray-600 text-lg">
                        {t("exploreSelection")}
                    </p>
                </div>

                {/* Category Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {categories.map((category) => (
                        <Link
                            key={category.id}
                            href={category.href}
                            className="group relative h-80 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
                        >
                            {/* Background Image with Zoom Effect */}
                            <div className="absolute inset-0">
                                <Image
                                    src={category.image}
                                    alt={t(category.titleKey)}
                                    fill
                                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                                {/* Dark Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-black/20 group-hover:from-black/80 group-hover:via-black/50 transition-all duration-300" />
                            </div>

                            {/* Text Content */}
                            <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                                <h3 className="text-white text-3xl font-bold mb-2 drop-shadow-lg group-hover:scale-110 transition-transform duration-300">
                                    {t(category.titleKey)}
                                </h3>

                                {/* Hover Indicator */}
                                <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    <span className="inline-block bg-white text-[var(--primary-red)] px-6 py-2 rounded-full font-bold text-sm">
                                        {t("browse")} →
                                    </span>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default CategoryGrid;
