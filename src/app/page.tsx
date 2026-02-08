"use client";

import { useState, useMemo } from "react";
import Hero from "@/components/Hero";
import OriginSelector from "@/components/OriginSelector";
import BundleDeals from "@/components/BundleDeals";
import CategoryGrid from "@/components/CategoryGrid";
import ProductListWidget from "@/components/ProductListWidget";
import CartSidebar from "@/components/CartSidebar";
import BackToTop from "@/components/BackToTop";
import { useStore } from "@/context/StoreContext";

// Sample product data for search (would come from API in production)
const allProducts = [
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
];

export default function Home() {
    const [cartSidebarOpen, setCartSidebarOpen] = useState(false);
    const { searchQuery, tp, language } = useStore();

    // Filter products based on search query (bilingual)
    const filteredProducts = useMemo(() => {
        if (!searchQuery || searchQuery.trim() === "") {
            return allProducts;
        }

        const lowerQuery = searchQuery.toLowerCase().trim();

        return allProducts.filter((product) => {
            const englishName = product.title.toLowerCase();
            const arabicName = tp(product.title).toLowerCase();
            const description = product.description.toLowerCase();

            return (
                englishName.includes(lowerQuery) ||
                arabicName.includes(lowerQuery) ||
                description.includes(lowerQuery)
            );
        });
    }, [searchQuery, tp]);

    const hasSearch = searchQuery && searchQuery.trim().length > 0;
    const isRTL = language === "ar";

    return (
        <div className="w-full">
            {/* Show Hero only when no search */}
            {!hasSearch && (
                <>
                    <Hero />
                    <OriginSelector />
                </>
            )}

            {/* Search Results or Normal Bundle Deals */}
            {hasSearch ? (
                <div className="w-full bg-white py-16 px-4">
                    <div className="max-w-7xl mx-auto">
                        <h2
                            className={`text-3xl md:text-4xl font-bold text-[var(--secondary-black)] mb-8 ${isRTL ? "text-right" : ""
                                }`}
                        >
                            {language === "ar"
                                ? `نتائج البحث (${filteredProducts.length})`
                                : `Search Results (${filteredProducts.length})`}
                        </h2>

                        {filteredProducts.length === 0 ? (
                            <div className="text-center py-12">
                                <p className="text-gray-500 text-lg">
                                    {language === "ar"
                                        ? "لم يتم العثور على منتجات"
                                        : "No products found"}
                                </p>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
                                {filteredProducts.map((product) => (
                                    <div
                                        key={product.id}
                                        className="group bg-white rounded-2xl border-2 border-gray-100 overflow-hidden hover:border-[var(--primary-red)] hover:shadow-2xl transition-all duration-300"
                                    >
                                        <div className="relative w-full h-64 bg-gray-50">
                                            <img
                                                src={product.image}
                                                alt={tp(product.title)}
                                                className="w-full h-full object-cover"
                                            />
                                            <div className="absolute top-4 left-4">
                                                <div className="bg-[var(--primary-red)] text-white px-4 py-2 rounded-full text-sm font-bold">
                                                    {product.badge}
                                                </div>
                                            </div>
                                        </div>
                                        <div className="p-6">
                                            <h3
                                                className={`text-lg font-bold text-[var(--secondary-black)] mb-2 line-clamp-2 ${isRTL ? "text-right" : ""
                                                    }`}
                                            >
                                                {tp(product.title)}
                                            </h3>
                                            <p className={`text-sm text-gray-600 mb-4 ${isRTL ? "text-right" : ""}`}>
                                                {product.description}
                                            </p>
                                            <div
                                                className={`flex items-baseline gap-3 ${isRTL ? "flex-row-reverse" : ""
                                                    }`}
                                            >
                                                <span className="text-2xl font-bold text-[var(--primary-red)]">
                                                    {product.price.toFixed(3)} OMR
                                                </span>
                                                <span className="text-sm text-gray-400 line-through">
                                                    {product.originalPrice.toFixed(3)} OMR
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            ) : (
                <BundleDeals onCartOpen={() => setCartSidebarOpen(true)} />
            )}

            <CategoryGrid />
            <ProductListWidget />

            {/* Cart Sidebar */}
            <CartSidebar isOpen={cartSidebarOpen} onClose={() => setCartSidebarOpen(false)} />

            {/* Back to Top Button */}
            <BackToTop />
        </div>
    );
}
