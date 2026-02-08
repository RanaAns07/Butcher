"use client";

import { motion, type Variants, AnimatePresence } from "framer-motion";
import { ShoppingCart } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { useCart } from "@/context/CartContext";
import Image from "next/image";
import { useMemo } from "react";

interface Product {
    id: string;
    name: string;
    nameAr: string;
    category: string;
    originalPrice?: number;
    price: number;
    badge?: string;
}

const ViewAllPage = () => {
    const { t, language, searchQuery } = useStore();
    const { addToCart, setCartSidebarOpen } = useCart();
    const isRTL = language === "ar";

    // All products data
    const allProducts: Product[] = [
        {
            id: "bundle-1",
            name: "2 Steaks Offer AUS Angus Beef",
            nameAr: "عرض 2 ستيك لحم بقري أنجس",
            category: "beef",
            originalPrice: 15.0,
            price: 9.0,
            badge: "Save up to 6.000 OMR",
        },
        {
            id: "bundle-2",
            name: "Premium Ribeye Bundle",
            nameAr: "باقة ريب آي فاخرة",
            category: "beef",
            originalPrice: 18.0,
            price: 12.5,
            badge: "Save up to 5.500 OMR",
        },
        {
            id: "bundle-3",
            name: "Mixed Grill Bundle",
            nameAr: "باقة مشويات مشكلة",
            category: "value-box",
            originalPrice: 20.0,
            price: 14.0,
            badge: "Save up to 6.000 OMR",
        },
        {
            id: "bundle-4",
            name: "Family Pack Special",
            nameAr: "عائلي خاص",
            category: "value-box",
            originalPrice: 35.0,
            price: 25.0,
            badge: "Save up to 10.000 OMR",
        },
        {
            id: "prod-1",
            name: "Beef Tenderloin Premium",
            nameAr: "لحم بقري تندرلوين فاخر",
            category: "beef",
            price: 65.0,
        },
        {
            id: "prod-2",
            name: "Fresh Lamb Shoulder",
            nameAr: "كتف خروف طازج",
            category: "lamb",
            price: 38.0,
        },
        {
            id: "prod-3",
            name: "Chicken Breast Fillets",
            nameAr: "شرائح صدور الدجاج",
            category: "chicken",
            price: 28.0,
        },
        {
            id: "prod-4",
            name: "Wagyu Burger Patties",
            nameAr: "برغر واغيو",
            category: "beef",
            price: 45.0,
        },
        {
            id: "prod-5",
            name: "Lamb Rack Premium",
            nameAr: "ضلع خروف فاخر",
            category: "lamb",
            price: 72.0,
        },
        {
            id: "prod-6",
            name: "Whole Chicken Marinated",
            nameAr: "دجاج كامل متبل",
            category: "chicken",
            price: 35.0,
        },
        {
            id: "prod-7",
            name: "Beef Short Ribs",
            nameAr: "ضلوع بقري قصيرة",
            category: "beef",
            price: 55.0,
        },
        {
            id: "prod-8",
            name: "Lamb Mince Premium",
            nameAr: "لحم خروف مفروم فاخر",
            category: "lamb",
            price: 32.0,
        },
        {
            id: "prod-9",
            name: "Chicken Wings Party Pack",
            nameAr: "عبوة أجنحة دجاج",
            category: "chicken",
            price: 24.0,
        },
        {
            id: "prod-10",
            name: "Beef Steak Cuts Assorted",
            nameAr: "قطع ستيك بقري مشكلة",
            category: "beef",
            price: 58.0,
        },
        {
            id: "prod-11",
            name: "Lamb Kebab Skewers",
            nameAr: "أسياخ كباب خروف",
            category: "lamb",
            price: 42.0,
        },
        {
            id: "prod-12",
            name: "Chicken Drumsticks",
            nameAr: "أفخاذ الدجاج",
            category: "chicken",
            price: 22.0,
        },
        {
            id: "prod-13",
            name: "Weekly Meat Box",
            nameAr: "صندوق اللحوم الأسبوعي",
            category: "value-box",
            price: 125.0,
        },
    ];

    // Filter products based on search query
    const filteredProducts = useMemo(() => {
        if (!searchQuery || searchQuery.trim() === "") {
            return allProducts;
        }

        const lowerQuery = searchQuery.toLowerCase().trim();

        return allProducts.filter((product) => {
            const englishName = product.name.toLowerCase();
            const arabicName = product.nameAr.toLowerCase();
            const category = product.category.toLowerCase();

            return (
                englishName.includes(lowerQuery) ||
                arabicName.includes(lowerQuery) ||
                category.includes(lowerQuery)
            );
        });
    }, [searchQuery, allProducts]);

    // Animation variants
    const containerVariants: Variants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.06,
            },
        },
    };

    const itemVariants: Variants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.4,
                ease: "easeOut",
            },
        },
    };

    const handleAddToCart = (product: Product) => {
        addToCart({
            id: product.id,
            name: product.name,
            price: product.price,
        });
        setCartSidebarOpen(true);
    };

    return (
        <div className="w-full bg-[var(--background)]">
            {/* All Products Grid */}
            <div className="max-w-7xl mx-auto px-4 py-16">
                <div className="mb-8">
                    <h2 className="text-3xl font-bold text-[var(--deep-charcoal)] mb-2">
                        {searchQuery ? t("searchResults") || "Search Results" : t("allProductsCollection")}
                    </h2>
                    {searchQuery && (
                        <p className="text-gray-600">
                            {filteredProducts.length} {filteredProducts.length === 1 ? "product" : "products"} found for "{searchQuery}"
                        </p>
                    )}
                    {searchQuery && filteredProducts.length === 0 && (
                        <p className="text-gray-500 mt-4">No products found. Try a different search term.</p>
                    )}
                </div>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
                >
                    {filteredProducts.map((product) => (
                        <motion.div
                            key={product.id}
                            variants={itemVariants}
                            className="product-card group relative bg-white card-clean overflow-hidden"
                        >
                            {/* Badge */}
                            {product.badge && (
                                <div className="absolute top-3 left-3 z-20 bg-[var(--primary-red)] text-white px-3 py-1.5 rounded-md font-bold text-sm">
                                    {product.badge}
                                </div>
                            )}

                            {/* Image */}
                            <div className="relative h-56 bg-gray-50 overflow-hidden">
                                <Image
                                    src="/steak-bundle.jpg"
                                    alt={product.name}
                                    fill
                                    className="object-cover product-card-image"
                                />
                            </div>

                            {/* Product Info */}
                            <div className="p-4 space-y-3">
                                <h3 className={`text-base font-semibold text-gray-900 line-clamp-2 min-h-[2.5rem] ${isRTL ? "text-right" : ""}`}>
                                    {language === "ar" ? product.nameAr : product.name}
                                </h3>

                                {/* Pricing */}
                                <div className={`flex items-baseline gap-2 ${isRTL ? "flex-row-reverse" : ""}`}>
                                    <span className="text-2xl font-bold text-[var(--primary-red)]">
                                        {product.price.toFixed(3)}
                                    </span>
                                    <span className="text-sm text-gray-500">OMR</span>
                                    {product.originalPrice && (
                                        <span className="text-base text-gray-400 line-through">
                                            {product.originalPrice.toFixed(3)}
                                        </span>
                                    )}
                                </div>

                                {/* Add to Cart Button */}
                                <button
                                    onClick={() => handleAddToCart(product)}
                                    className="btn-primary w-full flex items-center justify-center gap-2 text-sm"
                                >
                                    <ShoppingCart className="w-4 h-4" />
                                    {t("addToCart")}
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </div>
    );
};

export default ViewAllPage;
