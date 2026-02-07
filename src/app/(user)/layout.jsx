'use client'
import Navbar from "@/components/Header/Navbar";
import Footer from "@/components/Footer/Footer";

export default function PublicLayout({ children }) {

    return (
        <>
            <Navbar />
            {children}
            <Footer />
        </>
    );
}
