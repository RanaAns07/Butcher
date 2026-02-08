"use client";

import { useState, useEffect } from "react";
import { ChevronUp } from "lucide-react";
import { useStore } from "@/context/StoreContext";

const BackToTop = () => {
    const [isVisible, setIsVisible] = useState(false);
    const { language } = useStore();

    useEffect(() => {
        const toggleVisibility = () => {
            if (window.scrollY > 300) {
                setIsVisible(true);
            } else {
                setIsVisible(false);
            }
        };

        window.addEventListener("scroll", toggleVisibility);
        return () => window.removeEventListener("scroll", toggleVisibility);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };

    if (!isVisible) return null;

    return (
        <button
            onClick={scrollToTop}
            className={`fixed bottom-8 z-40 w-14 h-14 bg-[var(--primary-red)] text-white rounded-full shadow-lg hover:bg-[#A60D0D] transition-all duration-300 flex items-center justify-center group hover:scale-110 active:scale-95 ${language === "ar" ? "left-8" : "right-8"
                }`}
            aria-label="Back to top"
        >
            <ChevronUp className="w-6 h-6 group-hover:animate-bounce" />
        </button>
    );
};

export default BackToTop;
