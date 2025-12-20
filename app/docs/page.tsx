import { Terminal, BookOpen, Lightbulb, CheckCircle, Code } from "lucide-react";

export default function DocsPage() {
    return (
        <main className="home min-h-screen pt-24 pb-20 px-6 text-white/70">
            <div className="max-w-4xl mx-auto">

                {/* Header Section */}
                <header className="mb-16 border-b border-white/10 pb-8">
                    <div className="flex items-center gap-3 mb-4 text-blue-400">
                        <BookOpen className="w-6 h-6" />
                        <span className="text-sm font-bold uppercase tracking-widest">Documentation</span>
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">Getting Started</h1>
                    <p className="text-lg text-muted-foreground leading-relaxed">
                        Learn how to turn cryptic terminal errors into actionable solutions in seconds.
                    </p>
                </header>

                <div className="space-y-16">

                    {/* Section 1: Quick Start */}
                    <section id="quick-start">
                        <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
                            <div className="w-8 h-8 rounded-lg bg-blue-600/20 flex items-center justify-center text-blue-400 text-sm">1</div>
                            How to use the Normalizer
                        </h2>
                        <div className="grid gap-4">
                            <DocStep
                                title="Copy the Stack Trace"
                                content="When your terminal turns red, copy the entire block of text from the first line of the error down to the last file reference."
                            />
                            <DocStep
                                title="Paste in the Dashboard"
                                content="Head over to the Normalize page. Paste the raw text into the input field. Don't worry about formatting; Gemini handles the noise."
                            />
                            <DocStep
                                title="Analyze and Implement"
                                content="Review the plain-English explanation on the right. Copy the suggested code fix and paste it back into your editor."
                            />
                        </div>
                    </section>

                    {/* Section 2: Visual Demo / GIF placeholder */}
                    <section className="glass-card rounded-3xl overflow-hidden p-1 border-white/20">
                        <div className="aspect-video bg-black/60 flex items-center justify-center relative group cursor-pointer">
                            {/* Replace this div with an <img src="/demo.gif" /> or a <video /> tag */}
                            <video src="/demo.mp4" controls></video>

                        </div>
                    </section>

                    {/* Section 3: Use Cases */}
                    <section id="use-cases">
                        <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
                            <Lightbulb className="w-6 h-6 text-yellow-400" />
                            Common Use Cases
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <UseCaseCard
                                title="Hydration Errors"
                                desc="Perfect for React/Next.js users struggling with 'Text content does not match' errors."
                            />
                            <UseCaseCard
                                title="API Failures"
                                desc="Debug 404s or 500 errors by pasting your network response logs."
                            />
                            <UseCaseCard
                                title="Type Mismatches"
                                desc="Understand complex TypeScript union type errors without reading 50 lines of text."
                            />
                            <UseCaseCard
                                title="Auth Logic"
                                desc="Figure out why your middleware is redirecting in an infinite loop."
                            />
                        </div>
                    </section>

                    {/* Section 4: Pro Tips */}
                    <section className="bg-blue-600/10 border border-blue-500/20 rounded-2xl p-8">
                        <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                            <CheckCircle className="w-5 h-5 text-blue-400" />
                            Pro Tips for Better Results
                        </h3>
                        <ul className="space-y-3 text-muted-foreground text-sm">
                            <li className="flex gap-2">
                                <span className="text-blue-400">•</span>
                                Include the line of code that caused the error for 2x better accuracy.
                            </li>
                            <li className="flex gap-2">
                                <span className="text-blue-400">•</span>
                                If using Gemini 2.5 Flash, it can handle up to 1 million tokens—feel free to paste long logs.
                            </li>
                            <li className="flex gap-2">
                                <span className="text-blue-400">•</span>
                                Use the "Clear" button to start a fresh context for a new debugging session.
                            </li>
                        </ul>
                    </section>

                </div>
            </div>
        </main>
    );
}

// Helper Components
function DocStep({ title, content }: { title: string; content: string }) {
    return (
        <div className="p-6 rounded-xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] transition-colors">
            <h3 className="font-bold text-white mb-2">{title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{content}</p>
        </div>
    );
}

function UseCaseCard({ title, desc }: { title: string; desc: string }) {
    return (
        <div className="p-5 rounded-xl border border-white/10 bg-black/20 backdrop-blur-sm">
            <div className="flex items-center gap-2 mb-2">
                <Code className="w-4 h-4 text-blue-400" />
                <h4 className="font-semibold text-sm">{title}</h4>
            </div>
            <p className="text-xs text-muted-foreground leading-normal">{desc}</p>
        </div>
    );
}