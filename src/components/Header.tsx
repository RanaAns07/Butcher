"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import {
    Search,
    ShoppingCart,
    Heart,
    Menu,
    X,
    Beef,
    Dog,
    Globe
} from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useStore } from '@/context/StoreContext';
import CartSidebar from './CartSidebar';

const Header = () => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [cartSidebarOpen, setCartSidebarOpen] = useState(false);
    const { cartCount, wishlistCount } = useCart();
    const { language, setLanguage, searchQuery, setSearchQuery, t } = useStore();

    const navigationLinks = [
        { label: t('home'), href: '/' },
        { label: t('aboutUs'), href: '/about-us' },
        { label: t('questions'), href: '/questions' },
        { label: t('contactUs'), href: '/contact-us' },
        { label: t('offers'), href: '/offers' },
        { label: t('lamb'), href: '/products/lamb', icon: <Dog className="w-4 h-4" /> },
        { label: t('beef'), href: '/products/beef', icon: <Beef className="w-4 h-4" /> },
        { label: t('shopValueBoxes'), href: '/value-boxes' },
        { label: t('products'), href: '/products' },
        { label: t('chicken'), href: '/products/chicken' },
        { label: t('skeptic'), href: '/skeptic' },
    ];

    return (
        <header className="sticky top-0 z-50 shadow-md">
            {/* Top Bar - White Background */}
            <div className="bg-white border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-20 gap-4">
                        {/* Logo */}
                        <Link href="/" className="flex items-center gap-3 flex-shrink-0 group">
                            <div className="relative">
                                <div className="w-12 h-12 bg-gradient-to-br from-[var(--primary-red)] to-[#A60D0D] rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                                    <Beef className="w-7 h-7 text-white" strokeWidth={2.5} />
                                </div>
                                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-yellow-400 rounded-full border-2 border-white"></div>
                            </div>
                            <div className="hidden sm:block">
                                <h1 className="text-xl font-bold text-[var(--secondary-black)] leading-tight">
                                    The Premium Butcher
                                </h1>
                                <p className="text-xs text-gray-500 font-medium">Quality Meat Delivered</p>
                            </div>
                        </Link>

                        {/* Search Bar - Central */}
                        <div className="flex-1 max-w-2xl mx-4 hidden md:block">
                            <div className="relative">
                                <input
                                    type="text"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    placeholder={t('searchPlaceholder')}
                                    className="search-input"
                                    aria-label="Search products"
                                />
                                <button
                                    className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-[var(--primary-red)] text-white hover:bg-[#A60D0D] transition-all duration-200 active:scale-95"
                                    aria-label="Search"
                                >
                                    <Search className="w-5 h-5" />
                                </button>
                            </div>
                        </div>

                        {/* Right Icons */}
                        <div className="flex items-center gap-2 sm:gap-3">
                            {/* Mobile Search Toggle */}
                            <button className="icon-btn md:hidden" aria-label="Search">
                                <Search className="w-6 h-6 text-gray-700" />
                            </button>

                            {/* Wishlist */}
                            <Link href="/wishlist" className="icon-btn">
                                <Heart className="w-6 h-6 text-gray-700 hover:text-[var(--primary-red)] transition-colors" />
                                {wishlistCount > 0 && (
                                    <span className="badge">{wishlistCount}</span>
                                )}
                            </Link>

                            {/* Cart */}
                            <button onClick={() => setCartSidebarOpen(true)} className="icon-btn">
                                <ShoppingCart className="w-6 h-6 text-gray-700 hover:text-[var(--primary-red)] transition-colors" />
                                {cartCount > 0 && (
                                    <span className="badge">{cartCount}</span>
                                )}
                            </button>

                            {/* Language Toggle */}
                            <button
                                onClick={() => setLanguage(language === 'en' ? 'ar' : 'en')}
                                className="icon-btn flex items-center gap-2 px-3"
                                aria-label="Toggle language"
                            >
                                <Globe className="w-5 h-5 text-gray-700" />
                                <span className="text-sm font-semibold text-gray-700">
                                    {language === 'en' ? 'عربي' : 'EN'}
                                </span>
                            </button>

                            {/* Mobile Menu Toggle */}
                            <button
                                className="icon-btn lg:hidden"
                                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                                aria-label="Menu"
                            >
                                {mobileMenuOpen ? (
                                    <X className="w-6 h-6 text-gray-700" />
                                ) : (
                                    <Menu className="w-6 h-6 text-gray-700" />
                                )}
                            </button>
                        </div>
                    </div>

                    {/* Mobile Search Bar */}
                    <div className="md:hidden pb-4">
                        <div className="relative">
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Search products..."
                                className="search-input text-sm"
                                aria-label="Search products"
                            />
                            <button
                                className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-[var(--primary-red)] text-white hover:bg-[#A60D0D] transition-all duration-200"
                                aria-label="Search"
                            >
                                <Search className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Navigation Bar - Red Background */}
            <nav className="bg-[var(--primary-red)] hidden lg:block">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-center gap-6 xl:gap-8 h-12 overflow-x-auto">
                        {navigationLinks.map((link, index) => (
                            <Link
                                key={index}
                                href={link.href}
                                className="nav-link"
                            >
                                {link.icon && link.icon}
                                {link.label}
                            </Link>
                        ))}
                    </div>
                </div>
            </nav>

            {/* Mobile Navigation Menu */}
            {mobileMenuOpen && (
                <div className="lg:hidden bg-white border-t border-gray-200 shadow-lg">
                    <div className="max-w-7xl mx-auto px-4 py-4">
                        <nav className="flex flex-col gap-2">
                            {navigationLinks.map((link, index) => (
                                <Link
                                    key={index}
                                    href={link.href}
                                    className="flex items-center gap-2 px-4 py-3 text-gray-700 hover:bg-gray-50 hover:text-[var(--primary-red)] rounded-lg transition-all duration-200 font-medium"
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    {link.icon && link.icon}
                                    {link.label}
                                </Link>
                            ))}
                        </nav>
                    </div>
                </div>
            )}

            {/* Cart Sidebar */}
            <CartSidebar isOpen={cartSidebarOpen} onClose={() => setCartSidebarOpen(false)} />
        </header>
    );
};

export default Header;
