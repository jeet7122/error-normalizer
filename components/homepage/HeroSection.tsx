// components/homepage/HeroSection.tsx
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Terminal, Sparkles } from "lucide-react";
import Link from "next/link";

export default function HeroSection() {
    return (
        <section className="flex flex-col items-center justify-center pt-24 pb-16 px-4 text-center">
            {/* Small Badge for AI signal */}
            <Badge variant="secondary" className="mb-4 gap-1 px-3 py-1 bg-white/60 backdrop-blur-md border-white/20">
                <Sparkles className="w-3 h-3 text-yellow-600" />
                <span className="text-xs font-medium">Powered by Gemini 2.5 Flash</span>
            </Badge>

            {/* Main Title */}
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-b from-white to-white/50">
                Stop Guessing. <br />
                <span className="text-blue-400">Start Coding.</span>
            </h1>

            {/* Subtitle */}
            <p className="max-w-2xl text-lg md:text-xl text-muted-foreground mb-10 leading-relaxed">
                Don&apos;t let cryptic stack traces slow you down. We translate complex terminal
                errors into simple, human-readable instructions tailored for beginners.
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/normalize">
                    <Button size="lg" className="px-8 font-semibold h-12 text-md">
                        <Terminal className="mr-2 h-4 w-4" />
                        Normalize My Error
                    </Button>
                </Link>
                <Link href='/docs'>
                    <Button size="lg" variant="outline" className="px-8 font-semibold h-12 text-white hover:text-white text-md border-white/20 bg-white/5 hover:bg-white/10">
                        How it works
                    </Button>
                </Link>
            </div>
        </section>
    );
}