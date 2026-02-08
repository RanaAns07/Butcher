const SkeletonLoader = {
    ProductCard: () => (
        <div className="w-72 md:w-auto bg-white rounded-2xl border-2 border-gray-100 overflow-hidden animate-pulse">
            {/* Image Skeleton */}
            <div className="w-full h-64 bg-gray-200" />

            {/* Content Skeleton */}
            <div className="p-6 space-y-4">
                {/* Title */}
                <div className="h-6 bg-gray-200 rounded w-3/4" />

                {/* Description */}
                <div className="h-4 bg-gray-200 rounded w-1/2" />

                {/* Price */}
                <div className="flex gap-3">
                    <div className="h-8 bg-gray-200 rounded w-24" />
                    <div className="h-6 bg-gray-200 rounded w-20" />
                </div>

                {/* Button */}
                <div className="h-12 bg-gray-200 rounded-full w-full" />
            </div>
        </div>
    ),

    CategoryCard: () => (
        <div className="relative h-80 rounded-2xl overflow-hidden bg-gray-200 animate-pulse">
            {/* Shimmer effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer" />

            {/* Text placeholders */}
            <div className="absolute inset-0 flex flex-col items-center justify-center p-6 space-y-3">
                <div className="h-8 bg-gray-300/50 rounded w-48" />
                <div className="h-6 bg-gray-300/50 rounded w-32" />
            </div>
        </div>
    ),

    BundleDeals: () => (
        <div className="w-full bg-white py-16 px-4">
            <div className="max-w-7xl mx-auto">
                {/* Header Skeleton */}
                <div className="flex items-center justify-between mb-8">
                    <div className="h-10 bg-gray-200 rounded w-48 animate-pulse" />
                    <div className="h-6 bg-gray-200 rounded w-24 animate-pulse" />
                </div>

                {/* Products Grid */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    {[1, 2, 3, 4].map((i) => (
                        <SkeletonLoader.ProductCard key={i} />
                    ))}
                </div>
            </div>
        </div>
    ),

    CategoryGrid: () => (
        <div className="w-full bg-[#FAFAFA] py-16 px-4">
            <div className="max-w-7xl mx-auto">
                {/* Header Skeleton */}
                <div className="text-center mb-12">
                    <div className="h-12 bg-gray-200 rounded w-64 mx-auto mb-3 animate-pulse" />
                    <div className="h-6 bg-gray-200 rounded w-48 mx-auto animate-pulse" />
                </div>

                {/* Categories Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[1, 2, 3, 4, 5, 6].map((i) => (
                        <SkeletonLoader.CategoryCard key={i} />
                    ))}
                </div>
            </div>
        </div>
    ),
};

export default SkeletonLoader;
