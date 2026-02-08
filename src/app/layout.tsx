import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans, Almarai } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BackToTopButton from "@/components/BackToTopButton";
import { CartProvider } from "@/context/CartContext";
import { StoreProvider } from "@/context/StoreContext";

const inter = Inter({
    subsets: ["latin"],
    variable: "--font-inter",
    display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
    subsets: ["latin"],
    variable: "--font-plus-jakarta",
    display: "swap",
});

const almarai = Almarai({
    weight: ["300", "400", "700", "800"],
    subsets: ["arabic"],
    variable: "--font-almarai",
    display: "swap",
});

export const metadata: Metadata = {
    title: "The Premium Butcher - Quality Halal Meat Delivered in Muscat | Premium Cuts",
    description: "Order premium halal-certified meat cuts delivered fresh to your doorstep in Muscat. Australian Angus beef, New Zealand lamb, fresh poultry, and more. 2-hour delivery guarantee.",
    keywords: ["halal meat Muscat", "premium butcher", "meat delivery Oman", "fresh halal beef", "lamb delivery", "online butcher"],
    authors: [{ name: "The Premium Butcher" }],
    openGraph: {
        title: "The Premium Butcher - Quality Halal Meat Delivered in Muscat",
        description: "Premium halal-certified meat with 2-hour delivery. Australian beef, New Zealand lamb, fresh poultry.",
        type: "website",
        locale: "en_US",
        siteName: "The Premium Butcher",
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className={`${inter.variable} ${plusJakarta.variable} ${almarai.variable}`} suppressHydrationWarning>
            <body className="font-sans" suppressHydrationWarning>
                <StoreProvider>
                    <CartProvider>
                        <Header />
                        <main className="min-h-screen">
                            {children}
                        </main>
                        <Footer />
                        <BackToTopButton />
                    </CartProvider>
                </StoreProvider>
            </body>
        </html>
    );
}
