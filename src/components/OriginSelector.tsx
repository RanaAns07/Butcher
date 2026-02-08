"use client";

import { useState } from "react";
import { useStore } from "@/context/StoreContext";

type MeatType = "lamb" | "beef";

interface Country {
    name: string;
    flag: string;
    code: string;
}

const countries: Country[] = [
    { name: "australia", flag: "🇦🇺", code: "AU" },
    { name: "pakistan", flag: "🇵🇰", code: "PK" },
    { name: "newZealand", flag: "🇳🇿", code: "NZ" },
    { name: "somalia", flag: "🇸🇴", code: "SO" },
    { name: "india", flag: "🇮🇳", code: "IN" },
];

const OriginSelector = () => {
    const [selectedMeat, setSelectedMeat] = useState<MeatType>("lamb");
    const { t, language } = useStore();
    const isRTL = language === "ar";

    return (
        <div className="w-full bg-white py-16 px-4">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className={`text-center mb-12 ${isRTL ? "text-right" : ""}`}>
                    <h2 className="text-4xl md:text-5xl font-bold text-[var(--secondary-black)] mb-3">
                        {t("shopByOrigin")}
                    </h2>
                    <p className="text-gray-600 text-lg">
                        {t("globalAssets")}
                    </p>
                </div>

                {/* Segmented Control Toggle */}
                <div className="flex justify-center mb-12">
                    <div className="inline-flex bg-gray-100 rounded-full p-1.5 shadow-inner">
                        <button
                            onClick={() => setSelectedMeat("lamb")}
                            className={`px-8 md:px-12 py-3 rounded-full font-bold text-sm md:text-base tracking-wide transition-all duration-300 ${selectedMeat === "lamb"
                                    ? "bg-[var(--primary-red)] text-white shadow-lg scale-105"
                                    : "text-gray-600 hover:text-gray-900"
                                }`}
                        >
                            {t("lamb").toUpperCase()}
                        </button>
                        <button
                            onClick={() => setSelectedMeat("beef")}
                            className={`px-8 md:px-12 py-3 rounded-full font-bold text-sm md:text-base tracking-wide transition-all duration-300 ${selectedMeat === "beef"
                                    ? "bg-[var(--primary-red)] text-white shadow-lg scale-105"
                                    : "text-gray-600 hover:text-gray-900"
                                }`}
                        >
                            {t("beef").toUpperCase()}
                        </button>
                    </div>
                </div>

                {/* Country Flags Grid */}
                <div className="flex flex-wrap justify-center gap-6 md:gap-8">
                    {countries.map((country, index) => (
                        <div
                            key={country.code}
                            className="group cursor-pointer"
                            style={{
                                animationDelay: `${index * 100}ms`,
                            }}
                        >
                            <div className="flex flex-col items-center space-y-3">
                                {/* Flag Circle */}
                                <div className="w-24 h-24 md:w-28 md:h-28 rounded-full bg-gradient-to-br from-gray-50 to-gray-100 border-4 border-gray-200 shadow-md flex items-center justify-center text-5xl md:text-6xl group-hover:scale-110 group-hover:shadow-2xl group-hover:border-[var(--primary-red)] transition-all duration-300 group-hover:-rotate-6">
                                    {country.flag}
                                </div>

                                {/* Country Name */}
                                <p className="text-sm md:text-base font-semibold text-gray-700 group-hover:text-[var(--primary-red)] transition-colors duration-300">
                                    {t(country.name as keyof typeof t)}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Additional Info */}
                <div className={`text-center mt-12 ${isRTL ? "text-right" : ""}`}>
                    <p className="text-gray-500 text-sm">
                        {t("showingOptions").replace("{meat}", t(selectedMeat))}
                    </p>
                </div>
            </div>
        </div>
    );
};

export default OriginSelector;
