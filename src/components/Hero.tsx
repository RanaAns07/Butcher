"use client";

import Image from "next/image";
import { Tag, Truck, Shield } from "lucide-react";
import { useStore } from "@/context/StoreContext";

const Hero = () => {
    const { t, language } = useStore();
    const isRTL = language === "ar";

    return (
        <div className="w-full">
            {/* Hero Banner */}
            <div className="relative w-full h-[500px] md:h-[600px] overflow-hidden">
                <Image
                    src="/hero-premium-steaks.jpg"
                    alt="Premium ribeye and tomahawk steaks"
                    fill
                    priority
                    className="object-cover"
                    quality={90}
                />
                {/* Dark overlay for text readability */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />

                {/* Content Overlay */}
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center px-4 max-w-4xl mx-auto space-y-6 animate-fade-in">
                        {/* OFFERS Badge */}
                        <div className="inline-block bg-black px-8 py-3 rounded-lg shadow-2xl border-2 border-white/20 hover:scale-105 transition-transform duration-300">
                            <h1 className="text-white text-4xl md:text-5xl font-bold tracking-wider">
                                {t("offersTitle")}
                            </h1>
                        </div>

                        {/* Bilingual Text */}
                        <div className="space-y-2">
                            <p className={`text-white text-2xl md:text-3xl font-bold drop-shadow-lg ${isRTL ? "text-right" : ""}`}>
                                {t("premiumMeatArabic")}
                            </p>
                            <p className={`text-white text-xl md:text-2xl font-semibold tracking-wide drop-shadow-lg ${isRTL ? "text-right" : ""}`}>
                                {t("premiumMeat")}
                            </p>
                        </div>

                        {/* CTA Button */}
                        <button className="btn-primary mt-4 text-lg px-10 py-4">
                            {t("shopNow")}
                        </button>
                    </div>
                </div>
            </div>

            {/* Trust Signals Section */}
            <div className="bg-[#FDF2F2] py-16 px-4">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {/* Fresh and Halal */}
                        <div className="bg-white rounded-2xl p-8 text-center shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group">
                            <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                                <Shield className="w-10 h-10 text-white" strokeWidth={2.5} />
                            </div>
                            <h3 className={`text-2xl font-bold text-[var(--secondary-black)] mb-3 ${isRTL ? "text-right" : ""}`}>
                                {t("freshHalal")}
                            </h3>
                            <p className={`text-gray-600 leading-relaxed ${isRTL ? "text-right" : ""}`}>
                                {t("freshHalalDesc")}
                            </p>
                        </div>

                        {/* Delivered in a Box */}
                        <div className="bg-white rounded-2xl p-8 text-center shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group">
                            <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-[var(--primary-red)] to-[#A60D0D] rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                                <Tag className="w-10 h-10 text-white" strokeWidth={2.5} />
                            </div>
                            <h3 className={`text-2xl font-bold text-[var(--secondary-black)] mb-3 ${isRTL ? "text-right" : ""}`}>
                                {t("premiumPackaging")}
                            </h3>
                            <p className={`text-gray-600 leading-relaxed ${isRTL ? "text-right" : ""}`}>
                                {t("premiumPackagingDesc")}
                            </p>
                        </div>

                        {/* Fresh Delivery */}
                        <div className="bg-white rounded-2xl p-8 text-center shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group">
                            <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                                <Truck className="w-10 h-10 text-white" strokeWidth={2.5} />
                            </div>
                            <h3 className={`text-2xl font-bold text-[var(--secondary-black)] mb-3 ${isRTL ? "text-right" : ""}`}>
                                {t("hourDelivery")}
                            </h3>
                            <p className={`text-gray-600 leading-relaxed ${isRTL ? "text-right" : ""}`}>
                                {t("hourDeliveryDesc")}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Hero;
