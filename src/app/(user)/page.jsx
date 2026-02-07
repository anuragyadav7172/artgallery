'use client'
import Banner from "@/components/Banner/Banner";
import Hero from "@/components/Hero/Hero";
import LatestProducts from "@/components/LatestProducts/LatestProducts";
import Newsletter from "@/components/Newsletter/Newsletter";
import OurSpecs from "@/components/OurSpec/OurSpec";
import FeaturedProducts from "@/components/FeaturedProducts/FeaturedProducts";
import { FloatingTribalArt, TribalArtDivider } from '@/components/TribalDecorations/TribalDecorations';
import { tribalArtImages } from '@/assets/assets';

export default function Home() {
    return (
        <div className="relative">
            <FloatingTribalArt images={tribalArtImages} />
            <Banner />
            <Hero />
            <FeaturedProducts />
            <TribalArtDivider image={tribalArtImages[0]} />
            <LatestProducts />
            <TribalArtDivider image={tribalArtImages[1]} />
            <OurSpecs />
            <Newsletter />
        </div>
    );
}
