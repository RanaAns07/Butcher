"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { X, Plus, Minus, ShoppingCart, Loader2 } from "lucide-react";
import { useCart } from "@/context/CartContext";

interface Product {
    id: string;
    title: string;
    description: string;
    image: string;
    price: number;
    originalPrice: number;
    badge: string;
}

interface QuickViewModalProps {
    product: Product | null;
    isOpen: boolean;
    onClose: () => void;
    onAddToCart?: () => void;
}

const QuickViewModal = ({ product, isOpen, onClose, onAddToCart }: QuickViewModalProps) => {
    const { addToCart } = useCart();
    const [selectedWeight, setSelectedWeight] = useState("250g");
    const [spicesCount, setSpicesCount] = useState(0);
    const [isLoading, setIsLoading] = useState(false);
    const [isImageZoomed, setIsImageZoomed] = useState(false);

    // Close on ESC key
    useEffect(() => {
        const handleEscape = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
        };
        if (isOpen) {
            document.addEventListener("keydown", handleEscape);
            document.body.style.overflow = "hidden";
        }
        return () => {
            document.removeEventListener("keydown", handleEscape);
            document.body.style.overflow = "unset";
        };
    }, [isOpen, onClose]);

    const handleAddToCart = async () => {
        if (!product) return;

        setIsLoading(true);

        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 800));

        addToCart({
            id: `${product.id}-${selectedWeight}`,
            name: `${product.title} (${selectedWeight})`,
            price: product.price,
        });

        setIsLoading(false);
        onClose();

        // Trigger cart sidebar after short delay
        setTimeout(() => {
            onAddToCart?.();
        }, 100);
    };

    if (!isOpen || !product) return null;

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-fade-in"
            onClick={onClose}
        >
            {/* Modal Container */}
            <div
                className="relative bg-white rounded-2xl w-full max-w-5xl mx-4 max-h-[90vh] overflow-y-auto shadow-2xl animate-scale-in"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 z-10 p-2 bg-white rounded-full shadow-lg hover:bg-gray-100 transition-colors"
                    aria-label="Close modal"
                >
                    <X className="w-6 h-6 text-gray-700" />
                </button>

                {/* Content Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-6 md:p-10">
                    {/* Left: Product Image */}
                    <div className="relative">
                        <div
                            className="relative w-full h-96 md:h-full rounded-xl overflow-hidden bg-gray-50 cursor-zoom-in"
                            onMouseEnter={() => setIsImageZoomed(true)}
                            onMouseLeave={() => setIsImageZoomed(false)}
                        >
                            <Image
                                src={product.image}
                                alt={product.title}
                                fill
                                className={`object-cover transition-transform duration-500 ${isImageZoomed ? "scale-150" : "scale-100"
                                    }`}
                            />
                        </div>
                    </div>

                    {/* Right: Product Details */}
                    <div className="flex flex-col">
                        {/* Badge */}
                        <div className="mb-4">
                            <span className="inline-block bg-[var(--primary-red)] text-white px-4 py-2 rounded-full text-sm font-bold">
                                {product.badge}
                            </span>
                        </div>

                        {/* Title */}
                        <h2 className="text-3xl font-bold text-[var(--secondary-black)] mb-3">
                            {product.title}
                        </h2>

                        {/* Description */}
                        <p className="text-gray-600 mb-6">{product.description}</p>

                        {/* Pricing */}
                        <div className="flex items-baseline gap-3 mb-8">
                            <span className="text-4xl font-bold text-[var(--primary-red)]">
                                {product.price.toFixed(3)} OMR
                            </span>
                            <span className="text-xl text-gray-400 line-through">
                                {product.originalPrice.toFixed(3)} OMR
                            </span>
                        </div>

                        {/* Weight Selector */}
                        <div className="mb-6">
                            <label className="block text-sm font-bold text-gray-700 mb-3">
                                Select Weight
                            </label>
                            <div className="flex gap-3">
                                {["250g", "500g", "1kg"].map((weight) => (
                                    <label
                                        key={weight}
                                        className={`flex-1 cursor-pointer rounded-lg border-2 p-4 text-center font-semibold transition-all ${selectedWeight === weight
                                            ? "border-[var(--primary-red)] bg-red-50 text-[var(--primary-red)]"
                                            : "border-gray-200 hover:border-gray-300"
                                            }`}
                                    >
                                        <input
                                            type="radio"
                                            name="weight"
                                            value={weight}
                                            checked={selectedWeight === weight}
                                            onChange={(e) => setSelectedWeight(e.target.value)}
                                            className="sr-only"
                                        />
                                        {weight}
                                    </label>
                                ))}
                            </div>
                        </div>

                        {/* Spices Toggle */}
                        <div className="mb-8">
                            <label className="block text-sm font-bold text-gray-700 mb-3">
                                Add Spices (Optional)
                            </label>
                            <div className="flex items-center gap-4">
                                <button
                                    onClick={() => setSpicesCount(Math.max(0, spicesCount - 1))}
                                    disabled={spicesCount === 0}
                                    className="p-3 rounded-full border-2 border-gray-300 hover:border-[var(--primary-red)] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                                >
                                    <Minus className="w-5 h-5" />
                                </button>
                                <span className="text-2xl font-bold w-12 text-center">
                                    {spicesCount}
                                </span>
                                <button
                                    onClick={() => setSpicesCount(spicesCount + 1)}
                                    className="p-3 rounded-full border-2 border-gray-300 hover:border-[var(--primary-red)] transition-colors"
                                >
                                    <Plus className="w-5 h-5" />
                                </button>
                                <span className="text-sm text-gray-600 ml-2">
                                    {spicesCount === 0 ? "No spices" : `${spicesCount} pack${spicesCount > 1 ? "s" : ""}`}
                                </span>
                            </div>
                        </div>

                        {/* Add to Cart Button */}
                        <button
                            onClick={handleAddToCart}
                            disabled={isLoading}
                            className="w-full bg-[var(--primary-red)] text-white py-4 rounded-full font-bold text-lg hover:bg-[#A60D0D] disabled:bg-gray-400 transition-all duration-300 flex items-center justify-center gap-3 active:scale-95"
                        >
                            {isLoading ? (
                                <>
                                    <Loader2 className="w-6 h-6 animate-spin" />
                                    <span>Adding to Cart...</span>
                                </>
                            ) : (
                                <>
                                    <ShoppingCart className="w-6 h-6" />
                                    <span>Add to Cart</span>
                                </>
                            )}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default QuickViewModal;
