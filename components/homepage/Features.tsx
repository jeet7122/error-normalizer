import { Cpu, Globe, Zap, Shield, Code2, BookOpen } from "lucide-react";

const features = [
    {
        title: "Instant Normalization",
        description: "Gemini 1.5 Flash processes your stack trace in milliseconds, stripping away the noise to find the root cause.",
        icon: <Zap className="text-yellow-400" />,
    },
    {
        title: "Framework Aware",
        description: "Whether it's a Next.js hydration error or a TypeScript union type mismatch, we speak your framework's language.",
        icon: <Code2 className="text-blue-400" />,
    },
    {
        title: "Direct Documentation",
        description: "Get instant links to relevant MDN, React, or Next.js docs so you can learn while you fix.",
        icon: <BookOpen className="text-green-400" />,
    },
    {
        title: "Edge-Case Detection",
        description: "We don't just read the error; we analyze common beginner pitfalls like missing 'use client' directives.",
        icon: <Cpu className="text-purple-400" />,
    },
    {
        title: "Privacy First",
        description: "Your code stays yours. We only analyze the error message and relevant snippets you choose to provide.",
        icon: <Shield className="text-red-400" />,
    },
    {
        title: "Multilingual Support",
        description: "Explain errors in plain English, Spanish, Hindi, or any language you're most comfortable learning in.",
        icon: <Globe className="text-cyan-400" />,
    },
];

export default function Features() {
    return (
        <section className="py-24 px-4 relative">
            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-cyan-400 text-3xl md:text-4xl font-bold mb-4">Everything you need to debug faster</h2>
                    <p className="text-muted-foreground max-w-xl mx-auto">
                        Built specifically for early-career developers who want to understand the "Why" behind the "Red Text".
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className="p-8 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm hover:bg-white/10 transition-all group"
                        >
                            <div className="w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                {feature.icon}
                            </div>
                            <h3 className="text-xl text-cyan-400 font-semibold mb-3">{feature.title}</h3>
                            <p className="text-muted-foreground text-sm leading-relaxed">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}