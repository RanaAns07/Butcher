"use client";

import { useState, useEffect } from "react";
import { ChevronUp } from "lucide-react";
import { useStore } from "@/context/StoreContext";

const BackToTopButton = () => {
    const [isVisible, setIsVisible] = useState(false);
    const { language } = useStore();
    const isRTL = language === "ar";

    useEffect(() => {
        const toggleVisibility = () => {
            if (window.pageYOffset > 400) {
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

    return (
        <>
            {isVisible && (
                <button
                    onClick={scrollToTop}
                    className={`fixed bottom-8 z-50 w-12 h-12 rounded-full bg-[var(--primary-red)] text-white shadow-lg hover:bg-[#A60D0D] hover:shadow-xl transition-all duration-300 flex items-center justify-center group ${isRTL ? "left-8" : "right-8"
                        }`}
                    aria-label="Back to top"
                >
                    <ChevronUp className="w-6 h-6 group-hover:animate-bounce" />
                </button>
            )}
        </>
    );
};

export default BackToTopButton;
