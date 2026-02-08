"use client";

import { useState } from "react";
import { Phone, Mail, MapPin, Facebook, Instagram, Youtube } from "lucide-react";
import { useStore } from "@/context/StoreContext";

const ContactUsPage = () => {
    const { t, language } = useStore();
    const isRTL = language === "ar";

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        topic: "",
        message: "",
    });
    const [showSuccess, setShowSuccess] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Mock form submission
        setShowSuccess(true);
        setFormData({ name: "", email: "", topic: "", message: "" });

        // Hide success message after 5 seconds
        setTimeout(() => {
            setShowSuccess(false);
        }, 5000);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    return (
        <div className="w-full bg-white">
            {/* Split-View Layout */}
            <div className={`grid grid-cols-1 lg:grid-cols-2 min-h-[600px] ${isRTL ? "lg:grid-flow-dense" : ""}`}>
                {/* Left Column (Map) - Swaps to right in RTL */}
                <div className={`relative bg-gray-100 ${isRTL ? "lg:col-start-2" : ""}`}>
                    {/* Google Maps Embed */}
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d233518.74453068396!2d58.18202697!3d23.58800395!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e8dfd2b2c721b43%3A0x4b2f3c8f4c4c4c4c!2sMuscat%2C%20Oman!5e0!3m2!1sen!2s!4v1234567890123!5m2!1sen!2s"
                        width="100%"
                        height="100%"
                        style={{ border: 0, minHeight: "600px" }}
                        allowFullScreen
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        className="absolute inset-0"
                    />

                    {/* View Larger Map Button Overlay */}
                    <div className="absolute bottom-4 left-4 right-4 flex justify-center z-10">
                        <a
                            href="https://maps.google.com/?q=Muscat,Oman"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-white text-[var(--primary-red)] px-6 py-3 rounded-lg shadow-lg hover:bg-gray-50 transition-colors font-semibold flex items-center gap-2"
                        >
                            <MapPin className="w-5 h-5" />
                            {t("viewLargerMap")}
                        </a>
                    </div>
                </div>

                {/* Right Column (Contact Info & Form) - Swaps to left in RTL */}
                <div className={`p-8 lg:p-12 ${isRTL ? "lg:col-start-1" : ""}`}>
                    {/* Top Header - Red Box */}
                    <div className="bg-[var(--primary-red)] text-white p-6 rounded-xl mb-8">
                        <div className={`flex items-center gap-3 mb-4 ${isRTL ? "flex-row-reverse" : ""}`}>
                            <span className="text-4xl">🇴🇲</span>
                            <div className={isRTL ? "text-right" : ""}>
                                <h1 className="text-2xl font-bold mb-1">
                                    {t("contactUsHeader")}
                                </h1>
                                <p className="text-white/90">
                                    {t("contactUsSubheader")}
                                </p>
                            </div>
                        </div>

                        {/* Call Directly Button */}
                        <a
                            href="tel:98936003"
                            className="inline-block bg-white text-[var(--primary-red)] px-8 py-3 rounded-full font-bold hover:bg-gray-100 transition-colors flex items-center gap-2 w-fit"
                        >
                            <Phone className="w-5 h-5" />
                            {t("callDirectly")}
                        </a>
                    </div>

                    {/* Success Message */}
                    {showSuccess && (
                        <div className="bg-green-50 border-2 border-green-500 text-green-800 p-4 rounded-xl mb-6 animate-fade-in">
                            <p className="font-semibold">{t("formSuccess")}</p>
                        </div>
                    )}

                    {/* Contact Form */}
                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Name */}
                        <div>
                            <label
                                htmlFor="name"
                                className={`block text-sm font-bold text-gray-700 mb-2 ${isRTL ? "text-right" : ""}`}
                            >
                                {t("formName")}
                            </label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary-red)] focus:border-transparent transition-all"
                                dir={isRTL ? "rtl" : "ltr"}
                            />
                        </div>

                        {/* Email */}
                        <div>
                            <label
                                htmlFor="email"
                                className={`block text-sm font-bold text-gray-700 mb-2 ${isRTL ? "text-right" : ""}`}
                            >
                                {t("formEmail")}
                            </label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary-red)] focus:border-transparent transition-all"
                                dir="ltr"
                            />
                        </div>

                        {/* Topic/Subject */}
                        <div>
                            <label
                                htmlFor="topic"
                                className={`block text-sm font-bold text-gray-700 mb-2 ${isRTL ? "text-right" : ""}`}
                            >
                                {t("formTopic")}
                            </label>
                            <input
                                type="text"
                                id="topic"
                                name="topic"
                                value={formData.topic}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary-red)] focus:border-transparent transition-all"
                                dir={isRTL ? "rtl" : "ltr"}
                            />
                        </div>

                        {/* Message */}
                        <div>
                            <label
                                htmlFor="message"
                                className={`block text-sm font-bold text-gray-700 mb-2 ${isRTL ? "text-right" : ""}`}
                            >
                                {t("formMessage")}
                            </label>
                            <textarea
                                id="message"
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                required
                                rows={6}
                                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary-red)] focus:border-transparent transition-all resize-none"
                                dir={isRTL ? "rtl" : "ltr"}
                            />
                        </div>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            className="w-full bg-[var(--primary-red)] text-white py-4 rounded-full font-bold text-lg hover:bg-[#A60D0D] transition-colors active:scale-98"
                        >
                            {t("formSend")}
                        </button>
                    </form>

                    {/* Social Media Icons */}
                    <div className="mt-12 pt-8 border-t border-gray-200">
                        <h3 className={`text-lg font-bold text-gray-800 mb-4 ${isRTL ? "text-right" : ""}`}>
                            {t("followUsOnSocial")}
                        </h3>
                        <div className={`flex gap-4 ${isRTL ? "flex-row-reverse" : ""}`}>
                            <a
                                href="https://facebook.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-12 h-12 rounded-full bg-[#1877F2] flex items-center justify-center hover:scale-110 transition-transform"
                                aria-label="Facebook"
                            >
                                <Facebook className="w-6 h-6 text-white" />
                            </a>
                            <a
                                href="https://instagram.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-12 h-12 rounded-full bg-gradient-to-br from-[#833AB4] via-[#FD1D1D] to-[#F77737] flex items-center justify-center hover:scale-110 transition-transform"
                                aria-label="Instagram"
                            >
                                <Instagram className="w-6 h-6 text-white" />
                            </a>
                            <a
                                href="https://youtube.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-12 h-12 rounded-full bg-[#FF0000] flex items-center justify-center hover:scale-110 transition-transform"
                                aria-label="YouTube"
                            >
                                <Youtube className="w-6 h-6 text-white" />
                            </a>
                            <a
                                href="https://tiktok.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-12 h-12 rounded-full bg-black flex items-center justify-center hover:scale-110 transition-transform"
                                aria-label="TikTok"
                            >
                                <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                                </svg>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ContactUsPage;
