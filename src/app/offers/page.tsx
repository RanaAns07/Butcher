"use client";

import { useState } from "react";
import { motion, type Variants } from "framer-motion";
import { Beef, Dog, Bird, Package, Heart, Eye, ShoppingCart } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { useCart } from "@/context/CartContext";
import Image from "next/image";

interface OfferProduct {
    id: string;
    name: string;
    nameAr: string;
    category: "beef" | "lamb" | "chicken" | "value-box";
    originalPrice: number;
    price: number;
    badge?: string;
}

const OffersPage = () => {
    const { t, language } = useStore();
    const { addToCart, setCartSidebarOpen } = useCart();
    const isRTL = language === "ar";
    const [selectedCategory, setSelectedCategory] = useState<string>("all");
    const [quickViewProduct, setQuickViewProduct] = useState<OfferProduct | null>(null);

    // Simulated offer products
    const offerProducts: OfferProduct[] = [
        {
            id: "offer-1",
            name: "Premium Ribeye Bundle",
            nameAr: "باقة ريب آي فاخرة",
            category: "beef",
            originalPrice: 45.0,
            price: 33.75,
            badge: "-25%",
        },
        {
            id: "offer-2",
            name: "Wagyu Striploin Special",
            nameAr: "واغيو سترب لوين مميز",
            category: "beef",
            originalPrice: 85.0,
            price: 63.75,
            badge: "-25%",
        },
        {
            id: "offer-3",
            name: "Lamb Shoulder Cuts",
            nameAr: "قطع كتف الخروف",
            category: "lamb",
            originalPrice: 38.0,
            price: 28.5,
            badge: "-25%",
        },
        {
            id: "offer-4",
            name: "Organic Chicken Pack",
            nameAr: "باقة دجاج عضوي",
            category: "chicken",
            originalPrice: 22.0,
            price: 16.5,
            badge: "-25%",
        },
        {
            id: "offer-5",
            name: "Family Value Box",
            nameAr: "صندوق القيمة العائلي",
            category: "value-box",
            originalPrice: 120.0,
            price: 84.0,
            badge: "-30%",
        },
        {
            id: "offer-6",
            name: "Fresh Lamb Chops",
            nameAr: "قطع لحم ضأن طازجة",
            category: "lamb",
            originalPrice: 42.0,
            price: 31.5,
            badge: "-25%",
        },
        {
            id: "offer-7",
            name: "Beef Tenderloin Premium",
            nameAr: "لحم بقري تندرلوين فاخر",
            category: "beef",
            originalPrice: 65.0,
            price: 48.75,
            badge: "-25%",
        },
        {
            id: "offer-8",
            name: "BBQ Chicken Special",
            nameAr: "دجاج شواء خاص",
            category: "chicken",
            originalPrice: 28.0,
            price: 21.0,
            badge: "-25%",
        },
        {
            id: "offer-9",
            name: "Grill Master Bundle",
            nameAr: "باقة شواء الماستر",
            category: "value-box",
            originalPrice: 95.0,
            price: 66.5,
            badge: "-30%",
        },
        {
            id: "offer-10",
            name: "Somali Goat Carcass",
            nameAr: "ذبيحة ماعز صومالي",
            category: "lamb",
            originalPrice: 180.0,
            price: 135.0,
            badge: "-25%",
        },
        {
            id: "offer-11",
            name: "Mishkak with Skewers",
            nameAr: "مشكاك مع أسياخ",
            category: "beef",
            originalPrice: 32.0,
            price: 24.0,
            badge: "-25%",
        },
        {
            id: "offer-12",
            name: "Weekly Value Box",
            nameAr: "صندوق القيمة الأسبوعي",
            category: "value-box",
            originalPrice: 75.0,
            price: 52.5,
            badge: "-30%",
        },
    ];

    const categories = [
        { id: "all", label: t("allOffers"), icon: Package },
        { id: "beef", label: t("beef"), icon: Beef },
        { id: "lamb", label: t("lamb"), icon: Dog },
        { id: "chicken", label: t("chicken"), icon: Bird },
        { id: "value-box", label: t("valueBoxes"), icon: Package },
    ];

    const filteredProducts = selectedCategory === "all"
        ? offerProducts
        : offerProducts.filter(p => p.category === selectedCategory);

    // Animation variants for staggered fade-in
    const containerVariants: Variants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.08,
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

    const handleAddToCart = (product: OfferProduct) => {
        addToCart({
            id: product.id,
            name: product.name,
            price: product.price,
        });
        setCartSidebarOpen(true);
    };

    return (
        <div className="w-full bg-[var(--background)]">
            {/* Clean Hero Section */}
            <div className="relative w-full bg-gradient-to-br from-[#C21010] to-[#8B0000] py-20">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
                            {t("offersPageTitle")}
                        </h1>
                        <p className="text-xl text-white/90">
                            {t("offersPageSubtitle")}
                        </p>
                    </motion.div>
                </div>
            </div>

            {/* Clean Category Filter */}
            <div className="bg-white py-8 border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="flex justify-center gap-6 flex-wrap">
                        {categories.map((cat) => {
                            const Icon = cat.icon;
                            const isActive = selectedCategory === cat.id;
                            return (
                                <button
                                    key={cat.id}
                                    onClick={() => setSelectedCategory(cat.id)}
                                    className={`flex flex-col items-center gap-2 transition-all duration-200 ${isActive ? "scale-105" : ""
                                        }`}
                                >
                                    <div
                                        className={`w-16 h-16 rounded-full flex items-center justify-center transition-all ${isActive
                                            ? "bg-[var(--primary-red)] text-white shadow-md"
                                            : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                                            }`}
                                    >
                                        <Icon className="w-8 h-8" />
                                    </div>
                                    <span
                                        className={`text-sm font-medium ${isActive ? "text-[var(--primary-red)]" : "text-gray-600"
                                            }`}
                                    >
                                        {cat.label}
                                    </span>
                                </button>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* Clean Products Grid with Staggered Animation */}
            <div className="max-w-7xl mx-auto px-4 py-12">
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    key={selectedCategory}
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
                >
                    {filteredProducts.map((product, index) => (
                        <motion.div
                            key={product.id}
                            variants={itemVariants}
                            className="product-card group relative bg-white card-clean overflow-hidden"
                        >
                            {/* Sale Badge */}
                            {product.badge && (
                                <div className="absolute top-3 left-3 z-20 bg-[var(--primary-red)] text-white px-3 py-1.5 rounded-md font-bold text-sm">
                                    {product.badge}
                                </div>
                            )}

                            {/* Overlay Buttons - Functional */}
                            <div className="absolute top-3 right-3 z-20 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                <button
                                    onClick={() => setQuickViewProduct(product)}
                                    className="w-10 h-10 rounded-full bg-white border border-gray-200 shadow-sm flex items-center justify-center hover:bg-gray-50 hover:border-[var(--primary-red)] transition-all"
                                    aria-label="Quick view"
                                >
                                    <Eye className="w-5 h-5 text-gray-600" />
                                </button>
                                <button
                                    onClick={() => handleAddToCart(product)}
                                    className="w-10 h-10 rounded-full bg-white border border-gray-200 shadow-sm flex items-center justify-center hover:bg-[var(--primary-red)] hover:text-white hover:border-[var(--primary-red)] transition-all"
                                    aria-label="Add to cart"
                                >
                                    <ShoppingCart className="w-5 h-5" />
                                </button>
                            </div>

                            {/* Smart Product Image Placeholder */}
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
                                        {product.price.toFixed(2)}
                                    </span>
                                    <span className="text-sm text-gray-500">OMR</span>
                                    <span className="text-base text-gray-400 line-through">
                                        {product.originalPrice.toFixed(2)}
                                    </span>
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

            {/* Quick View Modal Placeholder */}
            {quickViewProduct && (
                <div
                    className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
                    onClick={() => setQuickViewProduct(null)}
                >
                    <div
                        className="bg-white rounded-lg p-6 max-w-2xl w-full"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex justify-between items-start mb-4">
                            <h2 className="text-2xl font-bold">
                                {language === "ar" ? quickViewProduct.nameAr : quickViewProduct.name}
                            </h2>
                            <button
                                onClick={() => setQuickViewProduct(null)}
                                className="text-gray-400 hover:text-gray-600"
                            >
                                ✕
                            </button>
                        </div>
                        <div className="space-y-4">
                            <Image
                                src="/steak-bundle.jpg"
                                alt={quickViewProduct.name}
                                width={600}
                                height={400}
                                className="w-full rounded-lg"
                            />
                            <div className="flex items-baseline gap-3">
                                <span className="text-3xl font-bold text-[var(--primary-red)]">
                                    {quickViewProduct.price.toFixed(2)} OMR
                                </span>
                                <span className="text-xl text-gray-400 line-through">
                                    {quickViewProduct.originalPrice.toFixed(2)} OMR
                                </span>
                            </div>
                            <button
                                onClick={() => {
                                    handleAddToCart(quickViewProduct);
                                    setQuickViewProduct(null);
                                }}
                                className="btn-primary w-full"
                            >
                                <ShoppingCart className="w-5 h-5 inline mr-2" />
                                {t("addToCart")}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default OffersPage;
