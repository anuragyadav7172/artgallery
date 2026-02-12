import { Playfair_Display, Inter } from "next/font/google";
import { Toaster } from "react-hot-toast";
import StoreProvider from "@/app/StoreProvider";
import "./globals.css";
import { TribalArtBorder, FloatingTribalArt } from "@/components/TribalDecorations/TribalDecorations";
import { tribalArtImages, brushImages } from "@/assets/assets";

const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-serif" });
const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const metadata = {
    title: "Art Gallery",
    description: "Premium Art Gallery",
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body className={`${playfair.variable} ${inter.variable} font-sans antialiased text-text-main bg-primary`}>
                <StoreProvider>
                    <Toaster />
                    <FloatingTribalArt images={brushImages} />
                    <TribalArtBorder images={tribalArtImages} position="left" isFixed={true} size={80} className="z-30 pointer-events-none hidden md:block" />
                    <TribalArtBorder images={tribalArtImages} position="right" isFixed={true} size={80} className="z-30 pointer-events-none hidden md:block" />
                    {children}
                </StoreProvider>
            </body>
        </html>
    );
}
