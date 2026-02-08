"use client";

import { Heart, Shield, Users, Trophy, Truck, Wallet, Calendar, DollarSign, MapPin } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import Image from "next/image";

const AboutUsPage = () => {
    const { t, language } = useStore();
    const isRTL = language === "ar";

    const values = [
        {
            icon: Heart,
            title: t("ourMessage"),
            text: t("ourMessageText"),
        },
        {
            icon: Shield,
            title: t("ourValues"),
            text: t("ourValuesText"),
        },
        {
            icon: Users,
            title: t("whatWeOffer"),
            text: t("whatWeOfferText"),
        },
        {
            icon: Trophy,
            title: t("whoWeServe"),
            text: t("whoWeServeText"),
        },
    ];

    const deliveryFAQs = [
        {
            icon: Truck,
            title: t("deliveryFastTitle"),
            text: t("deliveryFastText"),
        },
        {
            icon: Wallet,
            title: t("deliveryMinTitle"),
            text: t("deliveryMinText"),
        },
        {
            icon: Calendar,
            title: t("deliveryWhenTitle"),
            text: t("deliveryWhenText"),
        },
        {
            icon: DollarSign,
            title: t("deliveryTipTitle"),
            text: t("deliveryTipText"),
        },
        {
            icon: MapPin,
            title: t("deliveryWhereTitle"),
            text: t("deliveryWhereText"),
        },
    ];

    return (
        <div className="w-full bg-[#F5F0EB]">
            {/* Section 1: Brand Hero */}
            <div className="relative w-full h-[500px] bg-gradient-to-br from-[#F5F0EB] to-[#E8DFD4] overflow-hidden">
                {/* Cow Silhouette Placeholder */}
                <div className="absolute inset-0 flex items-center justify-center opacity-10">
                    <div className="w-96 h-96 bg-gradient-to-br from-gray-400 to-gray-600 rounded-full"></div>
                </div>

                {/* Text Overlay */}
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <div className="text-center space-y-4">
                        <h1 className={`text-5xl md:text-7xl font-bold text-[var(--secondary-black)] tracking-wider ${isRTL ? "font-arabic" : ""}`}>
                            {t("brandHero")}
                        </h1>
                        <div className="h-1 w-32 bg-[var(--primary-red)] mx-auto"></div>
                    </div>
                </div>
            </div>

            {/* Section 2: Premium Butcher's Luxury */}
            <div className="max-w-6xl mx-auto px-4 py-16">
                {/* Headline */}
                <div className={`text-center mb-12 ${isRTL ? "text-right" : ""}`}>
                    <h2 className="text-4xl md:text-5xl font-bold text-[var(--secondary-black)] mb-3">
                        {t("luxuryHeadline")}
                    </h2>
                    <p className="text-xl text-gray-600">
                        {t("luxurySubheadline")}
                    </p>
                </div>

                {/* Values List */}
                <div className="space-y-8">
                    {values.map((value, index) => {
                        const Icon = value.icon;
                        return (
                            <div
                                key={index}
                                className={`flex gap-6 p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 ${isRTL ? "flex-row-reverse" : ""
                                    }`}
                            >
                                {/* Icon */}
                                <div className="flex-shrink-0">
                                    <div className="w-16 h-16 rounded-full border-4 border-[var(--primary-red)] flex items-center justify-center">
                                        <Icon className="w-8 h-8 text-[var(--primary-red)]" strokeWidth={2.5} />
                                    </div>
                                </div>

                                {/* Text */}
                                <div className={`flex-1 ${isRTL ? "text-right" : ""}`}>
                                    <h3 className="text-2xl font-bold text-[var(--secondary-black)] mb-2">
                                        {value.title}
                                    </h3>
                                    <p className="text-gray-600 leading-relaxed">
                                        {value.text}
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Section 3: Delivery Information */}
            <div className="w-full bg-white py-16">
                {/* Header Bar */}
                <div className="bg-[var(--primary-red)] py-6 mb-12">
                    <h2 className={`text-3xl md:text-4xl font-bold text-white text-center ${isRTL ? "font-arabic" : ""}`}>
                        {t("deliveryInfo")}
                    </h2>
                </div>

                {/* FAQs List */}
                <div className="max-w-6xl mx-auto px-4 space-y-8">
                    {deliveryFAQs.map((faq, index) => {
                        const Icon = faq.icon;
                        return (
                            <div
                                key={index}
                                className={`flex gap-6 p-6 bg-[#F5F0EB] rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 ${isRTL ? "flex-row-reverse" : ""
                                    }`}
                            >
                                {/* Solid Red Icon */}
                                <div className="flex-shrink-0">
                                    <div className="w-16 h-16 rounded-full bg-[var(--primary-red)] flex items-center justify-center shadow-lg">
                                        <Icon className="w-8 h-8 text-white" strokeWidth={2.5} />
                                    </div>
                                </div>

                                {/* Text */}
                                <div className={`flex-1 ${isRTL ? "text-right" : ""}`}>
                                    <h3 className="text-xl font-bold text-[var(--secondary-black)] mb-2">
                                        {faq.title}
                                    </h3>
                                    <p className="text-gray-600 leading-relaxed">
                                        {faq.text}
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default AboutUsPage;
