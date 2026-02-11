'use client'
import Hero from "@/components/Hero/Hero";
import LatestProducts from "@/components/LatestProducts/LatestProducts";
import OurSpecs from "@/components/OurSpec/OurSpec";
import FeaturedProducts from "@/components/FeaturedProducts/FeaturedProducts";
import FloatingArt from '@/components/decorative/FloatingArt/FloatingArt';
import ArtDivider from '@/components/decorative/ArtDivider/ArtDivider';
import ArtCategories from '@/components/home/ArtCategories/ArtCategories';
import ArtistStatement from '@/components/home/ArtistStatement/ArtistStatement';
import CollectorReviews from '@/components/home/CollectorReviews/CollectorReviews';
import GalleryProcess from '@/components/home/GalleryProcess/GalleryProcess';
import { tribalArtImages } from '@/assets/assets';

export default function Home() {
    return (
        <div className="relative">
            {/* <FloatingArt images={tribalArtImages} /> */}
            <Hero />

            <FeaturedProducts />
            <ArtDivider image={tribalArtImages[0]} />

            <ArtCategories />
            <ArtDivider image={tribalArtImages[1]} />

            <LatestProducts />
            <ArtDivider image={tribalArtImages[2]} />

            <ArtistStatement />
            <ArtDivider image={tribalArtImages[3]} />

            <OurSpecs />
            <ArtDivider image={tribalArtImages[4]} />

            <CollectorReviews />
            <ArtDivider image={tribalArtImages[0]} />

            <GalleryProcess />
        </div>
    );
}
