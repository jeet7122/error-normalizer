"use client";

import { useState } from "react";
import Logo from "@/components/navbar/Logo";
import NavLinks from "@/components/navbar/NavLinks";
import { Menu } from "lucide-react";
import {
    Sheet,
    SheetContent,
    SheetTrigger,
    SheetHeader,
    SheetTitle,
} from "@/components/ui/sheet";
import Link from "next/link";
import {
    SignedIn,
    SignedOut,
    SignInButton,
    SignUpButton,
    UserButton,
} from "@clerk/nextjs";

export default function Navbar() {
    const [open, setOpen] = useState(false);

    return (
        <nav className="container mx-auto flex h-16 items-center justify-between px-4 md:px-8">
            <Logo />

            {/* Desktop */}
            <div className="hidden md:block">
                <NavLinks />
            </div>

            {/* Mobile */}
            <div className="md:hidden">
                <Sheet open={open} onOpenChange={setOpen}>
                    <SheetTrigger asChild>
                        <button
                            aria-label="Open menu"
                            className="p-2 text-white/70 hover:text-white"
                        >
                            <Menu className="h-6 w-6" />
                        </button>
                    </SheetTrigger>

                    <SheetContent
                        side="right"
                        className="bg-black/95 text-white border-white/10 px-6 py-6"
                    >
                        <SheetHeader className="text-left">
                            <SheetTitle className="flex items-center gap-2">
                                <Logo />
                            </SheetTitle>
                        </SheetHeader>

                        <MobileNavLinks close={() => setOpen(false)} />
                    </SheetContent>
                </Sheet>
            </div>
        </nav>
    );
}

/* -------------------- */
/* Mobile Links */
/* -------------------- */

function MobileNavLinks({ close }: { close: () => void }) {
    const linkClass =
        "text-lg hover:text-blue-400 hover:underline font-medium py-3 border-b border-white/10 active:opacity-70";

    return (
        <div className="mt-8 flex flex-col">
            <Link href="/" onClick={close} className={linkClass}>
                Home
            </Link>
            <Link href="/docs" onClick={close} className={linkClass}>
                Docs
            </Link>
            <Link href="/normalize" onClick={close} className={linkClass}>
                Normalize
            </Link>

            <div className="mt-6">
                <SignedIn>
                    <div className='text-white/60'>
                        <UserButton showName appearance={
                            {
                                elements: {
                                    userButtonBox: "text-white/70"
                            },}
                        } />
                    </div>
                </SignedIn>

                <SignedOut>
                    <SignInButton mode="modal">
                        <button
                            onClick={close}
                            className="w-full py-3 text-left text-lg"
                        >
                            Login
                        </button>
                    </SignInButton>

                    <SignUpButton mode="modal">
                        <button
                            onClick={close}
                            className="mt-4 w-full rounded-lg bg-blue-600 py-3 text-lg font-medium"
                        >
                            Join Free
                        </button>
                    </SignUpButton>
                </SignedOut>
            </div>
        </div>
    );
}
