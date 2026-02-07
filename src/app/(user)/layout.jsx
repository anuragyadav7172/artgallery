'use client'
import Banner from "@/components/Banner/Banner";
import Navbar from "@/components/Header/Navbar";
import Footer from "@/components/Footer/Footer";

export default function PublicLayout({ children }) {

    return (
        <>
            <Banner />
            <Navbar />
            {children}
            <Footer />
        </>
    );
}
