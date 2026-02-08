"use client";

import { X, Plus, Minus, ShoppingBag, Trash2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { useEffect } from "react";

interface CartSidebarProps {
    isOpen: boolean;
    onClose: () => void;
}

const CartSidebar = ({ isOpen, onClose }: CartSidebarProps) => {
    const { cartItems, addToCart, removeFromCart } = useCart();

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

    // Calculate subtotal
    const subtotal = cartItems.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 overflow-hidden">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
                onClick={onClose}
            />

            {/* Sidebar */}
            <div className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl flex flex-col animate-slide-in-right">
                {/* Header */}
                <div className="flex items-center justify-between px-6 py-5 border-b border-gray-200">
                    <div className="flex items-center gap-3">
                        <ShoppingBag className="w-6 h-6 text-[var(--primary-red)]" />
                        <h2 className="text-2xl font-bold text-[var(--secondary-black)]">
                            Shopping Cart
                        </h2>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 rounded-full hover:bg-gray-100 transition-colors"
                        aria-label="Close cart"
                    >
                        <X className="w-6 h-6 text-gray-600" />
                    </button>
                </div>

                {/* Cart Items */}
                <div className="flex-1 overflow-y-auto px-6 py-4">
                    {cartItems.length === 0 ? (
                        <div className="flex flex-col items-center justify-center h-full text-center">
                            <ShoppingBag className="w-20 h-20 text-gray-300 mb-4" />
                            <h3 className="text-xl font-semibold text-gray-600 mb-2">
                                Your cart is empty
                            </h3>
                            <p className="text-gray-400 mb-6">
                                Add some delicious items to get started!
                            </p>
                            <button
                                onClick={onClose}
                                className="btn-primary"
                            >
                                Continue Shopping
                            </button>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {cartItems.map((item) => (
                                <div
                                    key={item.id}
                                    className="flex gap-4 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
                                >
                                    {/* Thumbnail */}
                                    <div className="relative w-20 h-20 rounded-lg overflow-hidden bg-white flex-shrink-0">
                                        <Image
                                            src="/steak-bundle.jpg"
                                            alt={item.name}
                                            fill
                                            className="object-cover"
                                        />
                                    </div>

                                    {/* Details */}
                                    <div className="flex-1 min-w-0">
                                        <h4 className="font-semibold text-sm text-[var(--secondary-black)] mb-1 line-clamp-2">
                                            {item.name}
                                        </h4>
                                        <p className="text-[var(--primary-red)] font-bold text-lg">
                                            {item.price.toFixed(3)} OMR
                                        </p>

                                        {/* Quantity Controls */}
                                        <div className="flex items-center gap-2 mt-2">
                                            <button
                                                onClick={() => {
                                                    if (item.quantity > 1) {
                                                        // Decrement logic would go here
                                                    }
                                                }}
                                                className="p-1 rounded border border-gray-300 hover:border-[var(--primary-red)] transition-colors"
                                            >
                                                <Minus className="w-4 h-4" />
                                            </button>
                                            <span className="w-8 text-center font-semibold">
                                                {item.quantity}
                                            </span>
                                            <button
                                                onClick={() => addToCart({ id: item.id, name: item.name, price: item.price })}
                                                className="p-1 rounded border border-gray-300 hover:border-[var(--primary-red)] transition-colors"
                                            >
                                                <Plus className="w-4 h-4" />
                                            </button>
                                            <button
                                                onClick={() => removeFromCart(item.id)}
                                                className="ml-auto p-1 text-red-500 hover:bg-red-50 rounded transition-colors"
                                                aria-label="Remove item"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Footer */}
                {cartItems.length > 0 && (
                    <div className="border-t border-gray-200 px-6 py-5 bg-gray-50">
                        {/* Subtotal */}
                        <div className="flex items-center justify-between mb-4">
                            <span className="text-lg font-semibold text-gray-700">
                                Subtotal
                            </span>
                            <span className="text-2xl font-bold text-[var(--secondary-black)]">
                                {subtotal.toFixed(3)} OMR
                            </span>
                        </div>

                        {/* Actions */}
                        <div className="space-y-3">
                            <Link
                                href="/checkout"
                                className="block w-full bg-[var(--primary-red)] text-white py-4 rounded-full font-bold text-center hover:bg-[#A60D0D] transition-colors"
                                onClick={onClose}
                            >
                                Proceed to Checkout
                            </Link>
                            <button
                                onClick={onClose}
                                className="block w-full text-center text-gray-600 hover:text-[var(--primary-red)] font-semibold transition-colors"
                            >
                                Continue Shopping
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CartSidebar;
