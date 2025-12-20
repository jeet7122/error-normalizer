import type {Metadata} from "next";
import {Geist, Geist_Mono} from "next/font/google";
import "./globals.css";
import Header from "@/components/navbar/Header";
import {ClerkProvider} from "@clerk/nextjs";
import Footer from "@/components/footer/Footer";
import {SpeedInsights} from "@vercel/speed-insights/next";

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

export const metadata: Metadata = {
    title: "explain-my-errors",
    description: "Explanation of errors into more user-friendly way",
};

export default function RootLayout({
                                       children,
                                   }: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <ClerkProvider>
            <html lang="en">
            <body
                className={`${geistSans.variable} ${geistMono.variable} antialiased`}
            >
            <Header/>
            {children}
            <SpeedInsights/>
            <Footer />
            </body>
            </html>
        </ClerkProvider>
    );
}
