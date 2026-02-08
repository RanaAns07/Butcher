import Link from "next/link";
import { Beef, Facebook, Instagram, Twitter, Mail } from "lucide-react";

const Footer = () => {
    return (
        <footer className="bg-[var(--secondary-black)] text-white">
            {/* Main Footer Content */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
                    {/* Column 1: Branding */}
                    <div>
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-12 h-12 bg-gradient-to-br from-[var(--primary-red)] to-[#A60D0D] rounded-full flex items-center justify-center">
                                <Beef className="w-7 h-7 text-white" strokeWidth={2.5} />
                            </div>
                            <h3 className="text-xl font-bold">The Premium Butcher</h3>
                        </div>
                        <p className="text-gray-400 text-sm leading-relaxed">
                            Your trusted source for premium, halal-certified meat delivered fresh to your doorstep.
                            Quality and tradition in every cut.
                        </p>
                    </div>

                    {/* Column 2: Quick Links */}
                    <div>
                        <h4 className="text-lg font-bold mb-4">Quick Links</h4>
                        <ul className="space-y-3">
                            <li>
                                <Link href="/" className="text-gray-400 hover:text-white transition-colors">
                                    Home
                                </Link>
                            </li>
                            <li>
                                <Link href="/about-us" className="text-gray-400 hover:text-white transition-colors">
                                    About Us
                                </Link>
                            </li>
                            <li>
                                <Link href="/products" className="text-gray-400 hover:text-white transition-colors">
                                    Products
                                </Link>
                            </li>
                            <li>
                                <Link href="/bundles" className="text-gray-400 hover:text-white transition-colors">
                                    Bundle Deals
                                </Link>
                            </li>
                            <li>
                                <Link href="/offers" className="text-gray-400 hover:text-white transition-colors">
                                    Offers
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Column 3: Customer Support */}
                    <div>
                        <h4 className="text-lg font-bold mb-4">Customer Support</h4>
                        <ul className="space-y-3">
                            <li>
                                <Link href="/questions" className="text-gray-400 hover:text-white transition-colors">
                                    FAQ
                                </Link>
                            </li>
                            <li>
                                <Link href="/contact-us" className="text-gray-400 hover:text-white transition-colors">
                                    Contact Us
                                </Link>
                            </li>
                            <li>
                                <Link href="/shipping" className="text-gray-400 hover:text-white transition-colors">
                                    Shipping Policy
                                </Link>
                            </li>
                            <li>
                                <Link href="/halal" className="text-gray-400 hover:text-white transition-colors">
                                    Halal Certification
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Column 4: Newsletter */}
                    <div>
                        <h4 className="text-lg font-bold mb-4">Newsletter</h4>
                        <p className="text-gray-400 text-sm mb-4">
                            Join our meat-loving community
                        </p>
                        <form className="space-y-3">
                            <div className="relative">
                                <input
                                    type="email"
                                    placeholder="Your email address"
                                    className="w-full px-4 py-3 rounded-full bg-white/10 border border-white/20 text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[var(--primary-red)] transition-all"
                                />
                            </div>
                            <button
                                type="submit"
                                className="w-full bg-[var(--primary-red)] text-white px-6 py-3 rounded-full font-bold hover:bg-[#A60D0D] transition-all duration-300 flex items-center justify-center gap-2"
                            >
                                <Mail className="w-5 h-5" />
                                Subscribe
                            </button>
                        </form>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-white/10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                        {/* Copyright */}
                        <p className="text-gray-400 text-sm text-center md:text-left">
                            © {new Date().getFullYear()} The Premium Butcher. All rights reserved.
                        </p>

                        {/* Payment Methods */}
                        <div className="flex items-center gap-4">
                            <span className="text-gray-400 text-sm">We accept:</span>
                            <div className="flex items-center gap-3">
                                <div className="bg-white px-3 py-1.5 rounded text-xs font-bold text-gray-800">
                                    VISA
                                </div>
                                <div className="bg-white px-3 py-1.5 rounded text-xs font-bold text-gray-800">
                                    MC
                                </div>
                                <div className="bg-white px-3 py-1.5 rounded text-xs font-bold text-gray-800">
                                    AMEX
                                </div>
                            </div>
                        </div>

                        {/* Social Media */}
                        <div className="flex items-center gap-4">
                            <span className="text-gray-400 text-sm">Follow us:</span>
                            <div className="flex gap-3">
                                <a
                                    href="https://instagram.com"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-2 rounded-full bg-white/10 hover:bg-[var(--primary-red)] transition-colors"
                                    aria-label="Instagram"
                                >
                                    <Instagram className="w-5 h-5" />
                                </a>
                                <a
                                    href="https://facebook.com"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-2 rounded-full bg-white/10 hover:bg-[var(--primary-red)] transition-colors"
                                    aria-label="Facebook"
                                >
                                    <Facebook className="w-5 h-5" />
                                </a>
                                <a
                                    href="https://twitter.com"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-2 rounded-full bg-white/10 hover:bg-[var(--primary-red)] transition-colors"
                                    aria-label="Twitter"
                                >
                                    <Twitter className="w-5 h-5" />
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
