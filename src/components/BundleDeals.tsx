"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useStore } from "@/context/StoreContext";
import { useState, useEffect, useRef } from "react";
import QuickViewModal from "./QuickViewModal";

interface BundleDealsProps {
    onCartOpen?: () => void;
}

interface Product {
    id: string;
    title: string;
    description: string;
    image: string;
    price: number;
    originalPrice: number;
    badge: string;
}

const bundleProducts: Product[] = [
    {
        id: "bundle-1",
        title: "2 Steaks Offer AUS Angus Beef",
        description: "Striploin MB 2+ 250gm x 2",
        image: "/steak-bundle.jpg",
        price: 9.0,
        originalPrice: 15.0,
        badge: "Save up to 6.000 OMR",
    },
    {
        id: "bundle-2",
        title: "Premium Ribeye Bundle",
        description: "Grass-Fed Ribeye 300gm x 3",
        image: "/steak-bundle.jpg",
        price: 12.5,
        originalPrice: 18.0,
        badge: "Save up to 5.500 OMR",
    },
    {
        id: "bundle-3",
        title: "Mixed Grill Bundle",
        description: "Assorted Premium Cuts 1kg",
        image: "/steak-bundle.jpg",
        price: 14.0,
        originalPrice: 20.0,
        badge: "Save up to 6.000 OMR",
    },
    {
        id: "bundle-4",
        title: "Family Pack Special",
        description: "Mixed Cuts for 4-6 People",
        image: "/steak-bundle.jpg",
        price: 25.0,
        originalPrice: 35.0,
        badge: "Save up to 10.000 OMR",
    },
    {
        id: "bundle-5",
        title: "Premium Lamb Selection",
        description: "Best Cuts 1.5kg",
        image: "/steak-bundle.jpg",
        price: 28.0,
        originalPrice: 38.0,
        badge: "Save up to 10.000 OMR",
    },
    {
        id: "bundle-6",
        title: "BBQ Party Pack",
        description: "Variety Pack 2kg",
        image: "/steak-bundle.jpg",
        price: 35.0,
        originalPrice: 50.0,
        badge: "Save up to 15.000 OMR",
    },
    {
        id: "bundle-7",
        title: "Grill Master Bundle",
        description: "Premium Selection 1.8kg",
        image: "/steak-bundle.jpg",
        price: 32.0,
        originalPrice: 45.0,
        badge: "Save up to 13.000 OMR",
    },
    {
        id: "bundle-8",
        title: "Weekend Special",
        description: "Mixed Meats 2.5kg",
        image: "/steak-bundle.jpg",
        price: 42.0,
        originalPrice: 60.0,
        badge: "Save up to 18.000 OMR",
    },
    {
        id: "bundle-9",
        title: "Butcher's Choice Box",
        description: "Chef Selection 3kg",
        image: "/steak-bundle.jpg",
        price: 48.0,
        originalPrice: 70.0,
        badge: "Save up to 22.000 OMR",
    },
];

const BundleDeals = ({ onCartOpen }: BundleDealsProps = {}) => {
    const { addToCart } = useCart();
    const { t, tp, language } = useStore();
    const [addedItems, setAddedItems] = useState<Set<string>>(new Set());
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isPaused, setIsPaused] = useState(false);
    const [currentIndex, setCurrentIndex] = useState(0);
    const scrollContainerRef = useRef<HTMLDivElement>(null);
    const isRTL = language === "ar";

    // Calculate total pages based on visible cards (4 on desktop, 2 on tablet, 1 on mobile)
    const totalProducts = bundleProducts.length;
    const itemsPerPage = 4; // Approximate for desktop
    const totalPages = Math.ceil(totalProducts / itemsPerPage);

    // Track scroll position to update dots
    useEffect(() => {
        const container = scrollContainerRef.current;
        if (!container) return;

        const handleScroll = () => {
            const scrollLeft = container.scrollLeft;
            const cardWidth = 300; // Approximate width of one card
            const newIndex = Math.round(scrollLeft / cardWidth);
            setCurrentIndex(newIndex);
        };

        container.addEventListener('scroll', handleScroll);
        return () => container.removeEventListener('scroll', handleScroll);
    }, []);

    // Auto-scroll logic
    useEffect(() => {
        if (!scrollContainerRef.current || isPaused) return;

        const container = scrollContainerRef.current;
        const scrollInterval = setInterval(() => {
            if (container.scrollLeft + container.clientWidth >= container.scrollWidth - 10) {
                // Reached the end, smoothly scroll back to start
                container.scrollTo({ left: 0, behavior: "smooth" });
            } else {
                // Scroll forward by one card width (approx 300px)
                container.scrollBy({ left: 300, behavior: "smooth" });
            }
        }, 3000); // Every 3 seconds

        return () => clearInterval(scrollInterval);
    }, [isPaused]);

    const handleQuickBuy = (product: Product) => {
        setSelectedProduct(product);
        setIsModalOpen(true);
    };

    return (
        <div className="w-full bg-white py-16 px-4">
            <div className="max-w-7xl mx-auto">
                {/* Header with View All Link */}
                <div className={`flex items-center justify-between mb-8 ${isRTL ? "flex-row-reverse" : ""}`}>
                    <h2 className={`text-3xl md:text-4xl font-bold text-[var(--secondary-black)] ${isRTL ? "text-right" : ""}`}>
                        {t("bundleDeals")}
                    </h2>
                    <Link
                        href="/view-all"
                        className={`text-[var(--primary-red)] font-semibold hover:underline underline-offset-4 transition-all ${isRTL ? "text-left" : "text-right"}`}
                    >
                        {t("viewAll")}
                    </Link>
                </div>

                {/* Horizontal Auto-Scroll Container */}
                <div
                    ref={scrollContainerRef}
                    onMouseEnter={() => setIsPaused(true)}
                    onMouseLeave={() => setIsPaused(false)}
                    className="overflow-x-auto pb-4 -mx-4 px-4 snap-x snap-mandatory scrollbar-hide"
                    style={{
                        scrollbarWidth: "none",
                        msOverflowStyle: "none",
                    }}
                >
                    <div className="flex gap-6 min-w-max">
                        {bundleProducts.map((product) => (
                            <div
                                key={product.id}
                                className="group w-72 bg-white rounded-2xl border-2 border-gray-100 overflow-hidden hover:border-[var(--primary-red)] hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 snap-start flex-shrink-0"
                            >
                                {/* Image Container */}
                                <div className="relative w-full h-64 bg-gray-50 overflow-hidden">
                                    <Image
                                        src={product.image}
                                        alt={product.title}
                                        fill
                                        className="object-cover group-hover:scale-110 transition-transform duration-500"
                                    />
                                    {/* Badge */}
                                    <div className="absolute top-4 left-4">
                                        <div className="bg-[var(--primary-red)] text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">
                                            {product.badge}
                                        </div>
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="p-6">
                                    <h3 className={`text-lg font-bold text-[var(--secondary-black)] mb-2 line-clamp-2 ${isRTL ? "text-right" : ""}`}>
                                        {product.title}
                                    </h3>
                                    <p className={`text-sm text-gray-600 mb-4 ${isRTL ? "text-right" : ""}`}>
                                        {product.description}
                                    </p>

                                    {/* Pricing */}
                                    <div className={`flex items-baseline gap-3 mb-4 ${isRTL ? "flex-row-reverse" : ""}`}>
                                        <span className="text-2xl font-bold text-[var(--primary-red)]">
                                            {product.price.toFixed(3)} OMR
                                        </span>
                                        <span className="text-sm text-gray-400 line-through">
                                            {product.originalPrice.toFixed(3)} OMR
                                        </span>
                                    </div>

                                    {/* Quick Buy Button */}
                                    <button
                                        onClick={() => handleQuickBuy(product)}
                                        disabled={addedItems.has(product.id)}
                                        className={`w-full py-3 rounded-full font-bold text-sm tracking-wide transition-all duration-300 flex items-center justify-center gap-2 ${addedItems.has(product.id)
                                            ? "bg-green-500 text-white"
                                            : "bg-[var(--secondary-black)] text-white hover:bg-[var(--primary-red)] active:scale-95"
                                            }`}
                                    >
                                        {addedItems.has(product.id) ? (
                                            <>
                                                <span>✓</span>
                                                <span>{t("added")}</span>
                                            </>
                                        ) : (
                                            <>
                                                <ShoppingCart className="w-4 h-4" />
                                                <span>{t("quickBuy")}</span>
                                            </>
                                        )}
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Pagination Dots */}
                <div className="flex justify-center gap-2 mt-6">
                    {bundleProducts.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => {
                                if (scrollContainerRef.current) {
                                    const cardWidth = 300;
                                    scrollContainerRef.current.scrollTo({
                                        left: index * cardWidth,
                                        behavior: 'smooth'
                                    });
                                }
                            }}
                            className={`transition-all duration-300 rounded-full ${currentIndex === index
                                    ? 'w-8 h-2 bg-[var(--primary-red)]'
                                    : 'w-2 h-2 bg-gray-300 hover:bg-gray-400'
                                }`}
                            aria-label={`Go to slide ${index + 1}`}
                        />
                    ))}
                </div>
            </div>

            {/* Quick View Modal */}
            <QuickViewModal
                product={selectedProduct}
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onAddToCart={onCartOpen}
            />

            {/* Hide scrollbar globally for this section */}
            <style jsx>{`
                .scrollbar-hide::-webkit-scrollbar {
                    display: none;
                }
            `}</style>
        </div>
    );
};

export default BundleDeals;
