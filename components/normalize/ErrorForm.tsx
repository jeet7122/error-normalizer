"use client"

import { useState } from "react";
import { normalizeError } from "@/lib/ai/ai-actions";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Sparkles, Loader2, RotateCcw, Ghost } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

export default function ErrorFormSplit() {
    const [result, setResult] = useState<string | undefined>(undefined);
    const [loading, setLoading] = useState(false);
    const [input, setInput] = useState("");

    async function handleFormSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setLoading(true);
        const formData = new FormData(e.currentTarget);
        try {
            const response = await normalizeError(formData);
            setResult(response);
        } catch (err) {
            setResult("Failed to analyze. Please check your connection.");
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 h-[calc(100vh-140px)] px-4 m-2">

            {/* LEFT VIEW: INPUT */}
            <div className="p-6 border-r border-white/10 flex flex-col h-full bg-black/20">
                <form onSubmit={handleFormSubmit} className="flex flex-col h-full space-y-4">
                    <div className="flex items-center justify-between">
                        <label className="text-xs font-semibold uppercase tracking-wider text-white/40">Raw Stack Trace</label>
                        {result && (
                            <Button
                                type="button"
                                variant="ghost"
                                size="sm"
                                onClick={() => {setResult(undefined); setInput("")}}
                                className="h-7 text-xs text-red-400 hover:text-red-300"
                            >
                                <RotateCcw className="mr-1 h-3 w-3" /> Clear
                            </Button>
                        )}
                    </div>
                    <Textarea
                        name="stackTrace"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Paste terminal error here..."
                        className="flex-1 bg-black/40 border-white/5 text-white font-mono p-4 resize-none focus-visible:ring-blue-500/50"
                        required
                    />
                    <Button
                        type="submit"
                        disabled={loading || !input}
                        className="w-full bg-blue-600 hover:bg-blue-700 h-12 shrink-0 shadow-[0_0_20px_rgba(37,99,235,0.2)]"
                    >
                        {loading ? (
                            <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Gemini is thinking...</>
                        ) : (
                            <><Sparkles className="mr-2 h-4 w-4" /> Analyze Trace</>
                        )}
                    </Button>
                </form>
            </div>

            {/* RIGHT VIEW: SCROLLABLE RESULT */}
            <div className="h-full overflow-y-auto p-6 bg-gradient-to-br from-transparent to-blue-950/10">
                <div className="max-w-2xl mx-auto">
                    {loading ? (
                        <ResultSkeleton />
                    ) : result ? (
                        <div className="animate-in fade-in slide-in-from-right-4 duration-500">
                            <div className="flex items-center gap-2 mb-6">
                                <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                                <h2 className="font-semibold text-blue-400 tracking-tight text-lg">Analysis Complete</h2>
                            </div>
                            <div className="prose prose-invert max-w-none">
                                <p className="whitespace-pre-wrap text-gray-200 leading-relaxed font-sans border-l-2 border-blue-500/30 pl-6 py-2">
                                    {result}
                                </p>
                            </div>
                        </div>
                    ) : (
                        <div className="h-full flex flex-col items-center justify-center text-center opacity-20 mt-20">
                            <Ghost className="w-16 h-16 mb-4" />
                            <p className="text-lg font-medium text-white">No analysis yet</p>
                            <p className="text-sm text-white">Submit your error to see the magic happen.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

function ResultSkeleton() {
    return (
        <div className="space-y-6">
            <div className="flex items-center gap-2">
                <Skeleton className="h-4 w-32 bg-white/5" />
            </div>
            <Skeleton className="h-8 w-full bg-white/10" />
            <div className="space-y-3">
                <Skeleton className="h-4 w-[90%] bg-white/5" />
                <Skeleton className="h-4 w-[85%] bg-white/5" />
                <Skeleton className="h-4 w-[95%] bg-white/5" />
            </div>
            <Skeleton className="h-[200px] w-full bg-white/5 rounded-xl" />
        </div>
    );
}