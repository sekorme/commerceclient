"use client";
import {
    Footprints,
    Glasses,
    Briefcase,
    Shirt,
    ShoppingBasket,
    Hand,
    Venus,
} from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";

const categories = [
    {
        name: "All",
        icon: <ShoppingBasket className="w-4 h-4" />,
        slug: "all",
    },
    {
        name: "T-shirts",
        icon: <Shirt className="w-4 h-4" />,
        slug: "t-shirts",
    },
    {
        name: "Shoes",
        icon: <Footprints className="w-4 h-4" />,
        slug: "shoes",
    },
    {
        name: "Accessories",
        icon: <Glasses className="w-4 h-4" />,
        slug: "accessories",
    },
    {
        name: "Bags",
        icon: <Briefcase className="w-4 h-4" />,
        slug: "bags",
    },
    {
        name: "Dresses",
        icon: <Venus className="w-4 h-4" />,
        slug: "dresses",
    },
    {
        name: "Jackets",
        icon: <Shirt className="w-4 h-4" />,
        slug: "jackets",
    },
    {
        name: "Gloves",
        icon: <Hand className="w-4 h-4" />,
        slug: "gloves",
    },
];

const Categories = () => {
    const searchParams = useSearchParams();
    const router = useRouter();
    const pathname = usePathname();

    const selectedCategory = searchParams.get("category");
    const activeCategory = selectedCategory ?? "all";

    const handleChange = (value: string | null) => {
        const next = value || "all";
        if (next === activeCategory) return; // avoid unnecessary rerender to keep transition smooth
        const params = new URLSearchParams(searchParams);
        params.set("category", next);
        router.push(`${pathname}?${params.toString()}`, { scroll: false });
    };

    const containerRef = useRef<HTMLDivElement | null>(null);
    const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

    const activeIndex = useMemo(() =>
        Math.max(0, categories.findIndex((c) => c.slug === activeCategory)),
        [activeCategory]
    );

    const [indicator, setIndicator] = useState<{ left: number; top: number; width: number; height: number } | null>(null);

    useEffect(() => {
        const update = () => {
            const container = containerRef.current;
            const el = itemRefs.current[activeIndex];
            if (!container || !el) return;
            const cRect = container.getBoundingClientRect();
            const r = el.getBoundingClientRect();
            setIndicator({
                left: r.left - cRect.left,
                top: r.top - cRect.top,
                width: r.width,
                height: r.height,
            });
        };
        update();
        window.addEventListener("resize", update);
        return () => window.removeEventListener("resize", update);
    }, [activeIndex]);

    return (
        <div
            ref={containerRef}
            role="tablist"
            aria-label="Product categories"
            className="relative grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-2 bg-gray-100 p-2 rounded-lg mb-4 text-sm"
        >
            {/* animated background indicator */}
            {indicator && (
                <div
                    aria-hidden="true"
                    className="absolute rounded-md bg-white shadow-sm transition-all duration-300 ease-in-out"
                    style={{ left: indicator.left, top: indicator.top, width: indicator.width, height: indicator.height, zIndex: 5 }}
                />
            )}
            {categories.map((category, idx) => {
                const isActive = category.slug === activeCategory;
                return (
                    <div
                        ref={(el) => { itemRefs.current[idx] = el; }}
                        role="tab"
                        aria-selected={isActive}
                        className={`relative z-10 flex items-center justify-center gap-2 cursor-pointer px-2 py-1 rounded-md transition-colors duration-300 ease-in-out ${
                            isActive
                                ? "text-gray-900"
                                : "text-gray-500 hover:text-gray-700"
                        }`}
                        key={category.name}
                        onClick={() => handleChange(category.slug)}
                    >
                        {category.icon}
                        {category.name}
                    </div>
                );
            })}
        </div>
    );
};

export default Categories;