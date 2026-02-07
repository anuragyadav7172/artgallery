"use client";

import { AngledSlider } from "./AngledSlider";

export function AngledSliderDemo() {
    // Example images - Replace these with your own images
    const images = [
        {
            id: 1,
            url: "https://images.unsplash.com/photo-1554080353-a576cf803bda?auto=format&fit=crop&w=1000&q=80",
            title: "Premium Product 1",
            description: "Elegant design",
            alt: "Product showcase 1"
        },
        {
            id: 2,
            url: "https://images.unsplash.com/photo-1505144808419-1957a94ca61e?auto=format&fit=crop&w=1000&q=80",
            title: "Premium Product 2",
            description: "Timeless quality",
            alt: "Product showcase 2"
        },
        {
            id: 3,
            url: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1000&q=80",
            title: "Premium Product 3",
            description: "Sophisticated style",
            alt: "Product showcase 3"
        },
        {
            id: 4,
            url: "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?auto=format&fit=crop&w=1000&q=80",
            title: "Premium Product 4",
            description: "Luxury craftsmanship",
            alt: "Product showcase 4"
        },
        {
            id: 5,
            url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1000&q=80",
            title: "Premium Product 5",
            description: "Exclusive collection",
            alt: "Product showcase 5"
        },
        {
            id: 6,
            url: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1000&q=80",
            title: "Premium Product 6",
            description: "Refined elegance",
            alt: "Product showcase 6"
        },
    ];

    return (
        <div className="w-full">
            <div className="text-center mb-8">
                <h2 className="text-4xl font-serif font-bold text-[#2E2E2E] mb-2">
                    Featured <span className="text-[#C2A875]">Collection</span>
                </h2>
                <p className="text-[#6B6B6B] text-lg">
                    Discover our curated selection of premium products
                </p>
            </div>

            <AngledSlider
                items={images}
                speed={30}
                direction="left"
                containerHeight="450px"
                cardWidth="350px"
                gap="50px"
                angle={15}
                hoverScale={1.08}
            />
        </div>
    );
}
