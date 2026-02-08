"use client";

import React, { createContext, useContext, useState, ReactNode, useEffect } from "react";
import { translations, translateProduct, type Language } from "@/lib/translations";

interface StoreContextType {
    language: Language;
    setLanguage: (lang: Language) => void;
    searchQuery: string;
    setSearchQuery: (query: string) => void;
    t: (key: string) => string;
    tp: (productName: string) => string; // translate product
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider = ({ children }: { children: ReactNode }) => {
    const [language, setLanguage] = useState<Language>("en");
    const [searchQuery, setSearchQuery] = useState("");

    // Update document direction when language changes
    useEffect(() => {
        document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
        document.documentElement.lang = language;

        // Apply Arabic font class
        if (language === "ar") {
            document.documentElement.classList.add("font-arabic");
        } else {
            document.documentElement.classList.remove("font-arabic");
        }
    }, [language]);

    const t = (key: string): string => {
        return translations[language][key as keyof typeof translations.en] || key;
    };

    const tp = (productName: string): string => {
        return translateProduct(productName, language);
    };

    return (
        <StoreContext.Provider
            value={{
                language,
                setLanguage,
                searchQuery,
                setSearchQuery,
                t,
                tp,
            }}
        >
            {children}
        </StoreContext.Provider>
    );
};

export const useStore = () => {
    const context = useContext(StoreContext);
    if (!context) {
        throw new Error("useStore must be used within StoreProvider");
    }
    return context;
};
