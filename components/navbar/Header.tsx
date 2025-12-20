// components/layout/Header.tsx
import Navbar from "@/components/navbar/Navbar";

export default function Header() {
    return (
        <header className='fixed top-0 left-0 w-full z-50 border-b border-white/5 bg-black/20 backdrop-blur-md text-white/80'>
            <Navbar />
        </header>
    );
}