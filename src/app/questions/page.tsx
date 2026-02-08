"use client";

import { Phone, Mail, MessageCircle } from "lucide-react";
import { useStore } from "@/context/StoreContext";

const QuestionsPage = () => {
    const { t, language } = useStore();
    const isRTL = language === "ar";

    const faqs = [
        { question: t("faqQ1"), answer: t("faqA1") },
        { question: t("faqQ2"), answer: t("faqA2") },
        { question: t("faqQ3"), answer: t("faqA3") },
        { question: t("faqQ4"), answer: t("faqA4") },
        { question: t("faqQ5"), answer: t("faqA5") },
        { question: t("faqQ6"), answer: t("faqA6") },
        { question: t("faqQ7"), answer: t("faqA7") },
    ];

    return (
        <div className="w-full bg-[#F5F0EB] min-h-screen py-16 px-4">
            <div className="max-w-4xl mx-auto">
                {/* Page Title */}
                <h1
                    className={`text-4xl md:text-5xl font-bold text-[var(--secondary-black)] mb-12 text-center ${isRTL ? "font-arabic" : ""
                        }`}
                >
                    {t("faqTitle")}
                </h1>

                {/* FAQ List */}
                <div className="space-y-8">
                    {faqs.map((faq, index) => (
                        <div
                            key={index}
                            className={`pb-8 border-b border-[#C21010] ${isRTL ? "text-right" : ""}`}
                        >
                            {/* Question - Serif Font, Red */}
                            <h2
                                className={`text-2xl font-serif text-[#C21010] mb-4 ${isRTL ? "font-arabic" : ""
                                    }`}
                                style={{ fontFamily: isRTL ? "inherit" : "'Times New Roman', serif" }}
                            >
                                {faq.question}
                            </h2>

                            {/* Answer - Sans-serif, Dark Grey */}
                            <p className="text-[#333] leading-relaxed text-lg">
                                {faq.answer}
                            </p>
                        </div>
                    ))}
                </div>

                {/* Contact Support Footer Widget */}
                <div className={`mt-12 pt-8 ${isRTL ? "text-right" : ""}`}>
                    {/* Header */}
                    <h2
                        className={`text-2xl font-serif text-[#C21010] mb-6 ${isRTL ? "font-arabic" : ""
                            }`}
                        style={{ fontFamily: isRTL ? "inherit" : "'Times New Roman', serif" }}
                    >
                        {t("contactSupportTitle")}
                    </h2>

                    {/* Contact Methods */}
                    <div className={`space-y-4 ${isRTL ? "text-right" : ""}`}>
                        {/* Phone */}
                        <div className={`flex items-center gap-3 ${isRTL ? "flex-row-reverse" : ""}`}>
                            <div className="w-12 h-12 rounded-full bg-[#C21010] flex items-center justify-center flex-shrink-0">
                                <Phone className="w-6 h-6 text-white" />
                            </div>
                            <div>
                                <p className="text-sm text-gray-600 font-semibold">{t("phone")}</p>
                                <a
                                    href="tel:98936003"
                                    className="text-lg text-[#C21010] hover:underline font-medium"
                                    dir="ltr"
                                >
                                    98936003
                                </a>
                            </div>
                        </div>

                        {/* Email */}
                        <div className={`flex items-center gap-3 ${isRTL ? "flex-row-reverse" : ""}`}>
                            <div className="w-12 h-12 rounded-full bg-[#C21010] flex items-center justify-center flex-shrink-0">
                                <Mail className="w-6 h-6 text-white" />
                            </div>
                            <div>
                                <p className="text-sm text-gray-600 font-semibold">{t("email")}</p>
                                <a
                                    href="mailto:supporttpbutcher@tpbutcher.com"
                                    className="text-lg text-[#C21010] hover:underline font-medium break-all"
                                    dir="ltr"
                                >
                                    supporttpbutcher@tpbutcher.com
                                </a>
                            </div>
                        </div>

                        {/* WhatsApp / Contact Form */}
                        <div className={`flex items-center gap-3 mt-6 ${isRTL ? "flex-row-reverse" : ""}`}>
                            <div className="w-12 h-12 rounded-full bg-[#C21010] flex items-center justify-center flex-shrink-0">
                                <MessageCircle className="w-6 h-6 text-white" />
                            </div>
                            <p className="text-[#333] leading-relaxed">
                                {t("contactSupportText")}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default QuestionsPage;
