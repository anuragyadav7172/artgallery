'use client';

import ArtistStatement from '@/components/home/ArtistStatement/ArtistStatement';
import InstagramGallery from '@/components/home/InstagramGallery/InstagramGallery';
import PageTitle from '@/components/PageTitle/PageTitle';
import ArtDivider from '@/components/decorative/ArtDivider/ArtDivider';
import { tribalArtImages } from '@/assets/assets';

export default function About() {
    return (
        <div className="min-h-screen">
            {/* Page Title */}
            <PageTitle heading="About Us" text="Learn more about our gallery" />

            {/* Artist Statement Section */}
            <ArtistStatement />

            <ArtDivider image={tribalArtImages[0]} />

            {/* Instagram Gallery Section */}
            <InstagramGallery />
        </div>
    );
}
