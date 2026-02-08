import Image from "next/image";
import { useStore } from "@/context/StoreContext";

interface MiniProduct {
    id: string;
    name: string;
    image: string;
    price: number;
    originalPrice: number;
    isSoldOut?: boolean;
}

const topRatings: MiniProduct[] = [
    {
        id: "tr-1",
        name: "Premium Wagyu Striploin",
        image: "/steak-bundle.jpg",
        price: 45.0,
        originalPrice: 60.0,
    },
    {
        id: "tr-2",
        name: "Australian Angus Ribeye",
        image: "/steak-bundle.jpg",
        price: 38.5,
        originalPrice: 50.0,
    },
    {
        id: "tr-3",
        name: "New Zealand Lamb Chops",
        image: "/steak-bundle.jpg",
        price: 32.0,
        originalPrice: 42.0,
    },
];

const bestSellers: MiniProduct[] = [
    {
        id: "bs-1",
        name: "Family Mixed Grill Pack",
        image: "/steak-bundle.jpg",
        price: 55.0,
        originalPrice: 75.0,
    },
    {
        id: "bs-2",
        name: "Premium Beef Bundle",
        image: "/steak-bundle.jpg",
        price: 42.0,
        originalPrice: 58.0,
    },
    {
        id: "bs-3",
        name: "Lamb Shoulder Special",
        image: "/steak-bundle.jpg",
        price: 28.0,
        originalPrice: 38.0,
    },
];

const soldOut: MiniProduct[] = [
    {
        id: "so-1",
        name: "Limited Edition Tomahawk",
        image: "/steak-bundle.jpg",
        price: 85.0,
        originalPrice: 110.0,
        isSoldOut: true,
    },
    {
        id: "so-2",
        name: "Dry-Aged Sirloin Premium",
        image: "/steak-bundle.jpg",
        price: 52.0,
        originalPrice: 68.0,
        isSoldOut: true,
    },
    {
        id: "so-3",
        name: "Heritage Breed Lamb Rack",
        image: "/steak-bundle.jpg",
        price: 48.0,
        originalPrice: 65.0,
        isSoldOut: true,
    },
];

interface MiniProductCardProps {
    product: MiniProduct;
}

const MiniProductCard = ({ product }: MiniProductCardProps) => {
    const { language, tp, t } = useStore();
    const isRTL = language === "ar";

    return (
        <div
            className={`flex gap-4 p-3 bg-white rounded-lg hover:bg-gray-50 transition-colors ${product.isSoldOut ? "opacity-50" : ""
                }`}
        >
            {/* Thumbnail */}
            <div className={`relative w-20 h-20 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0 ${isRTL ? "order-2" : ""}`}>
                <Image
                    src={product.image}
                    alt={tp(product.name)}
                    fill
                    className="object-cover"
                />
                {product.isSoldOut && (
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                        <span className="text-white text-xs font-bold bg-red-500 px-2 py-1 rounded">
                            {t("soldOut")}
                        </span>
                    </div>
                )}
            </div>

            {/* Details */}
            <div className={`flex-1 min-w-0 ${isRTL ? "order-1 text-right" : ""}`}>
                <h4 className="text-sm font-semibold text-[var(--secondary-black)] mb-1 line-clamp-2">
                    {tp(product.name)}
                </h4>
                <div className={`flex items-baseline gap-2 ${isRTL ? "flex-row-reverse justify-end" : ""}`}>
                    <span className="text-[var(--primary-red)] font-bold text-base">
                        {product.price.toFixed(3)} OMR
                    </span>
                    <span className="text-gray-400 text-sm line-through">
                        {product.originalPrice.toFixed(3)}
                    </span>
                </div>
            </div>
        </div>
    );
};

const ProductListWidget = () => {
    const { t, language } = useStore();
    const isRTL = language === "ar";

    return (
        <div className="w-full bg-gray-50 py-16 px-4">
            <div className="max-w-7xl mx-auto">
                <div className={`grid grid-cols-1 md:grid-cols-3 gap-8 ${isRTL ? "text-right" : ""}`}>
                    {/* Top Ratings */}
                    <div>
                        <h3 className="text-2xl font-bold text-[var(--secondary-black)] mb-6">
                            {t("topRatings")}
                        </h3>
                        <div className="space-y-3">
                            {topRatings.map((product) => (
                                <MiniProductCard key={product.id} product={product} />
                            ))}
                        </div>
                    </div>

                    {/* Best Sellers */}
                    <div>
                        <h3 className="text-2xl font-bold text-[var(--secondary-black)] mb-6">
                            {t("bestSellers")}
                        </h3>
                        <div className="space-y-3">
                            {bestSellers.map((product) => (
                                <MiniProductCard key={product.id} product={product} />
                            ))}
                        </div>
                    </div>

                    {/* Sold Out */}
                    <div>
                        <h3 className="text-2xl font-bold text-[var(--secondary-black)] mb-6">
                            {t("soldOutNow")}
                        </h3>
                        <div className="space-y-3">
                            {soldOut.map((product) => (
                                <MiniProductCard key={product.id} product={product} />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductListWidget;
