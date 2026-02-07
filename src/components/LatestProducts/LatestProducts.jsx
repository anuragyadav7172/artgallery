'use client'
import React from 'react'
import Title from "@/components/Title/Title";
import { AngledSlider } from '@/components/AngledSlider/AngledSlider';
import { angledSliderImages } from '@/assets/assets';

const LatestProducts = () => {

    // Create slider items from the 6 custom images
    const sliderItems = angledSliderImages.map((image, index) => ({
        id: `slider-${index + 1}`,
        url: image,
        title: `Featured Product ${index + 1}`,
        description: "Premium Quality",
        alt: `Product showcase ${index + 1}`
    }));

    return (
        <div className='my-20'>
            <div className='px-6 max-w-6xl mx-auto mb-8'>
                <Title
                    title='Latest Products'
                    description={`Discover our newest arrivals - ${sliderItems.length} premium products`}
                    href='/shop'
                />
            </div>

            <AngledSlider
                items={sliderItems}
                speed={35}
                direction="left"
                containerHeight="450px"
                cardWidth="320px"
                gap="45px"
                angle={18}
                hoverScale={1.08}
            />
        </div>
    )
}

export default LatestProducts