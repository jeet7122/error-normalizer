"use client";

import { useEffect, useState } from "react";
import { normalizeError } from "@/lib/ai/ai-actions";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
    Sparkles,
    Loader2,
    RotateCcw,
    Ghost,
} from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { AIResult } from "@/lib/types/AIResult";
import { ErrorHistorySidebar } from "@/components/normalize/ErrorHistorySidebar";
import { ErrorHistoryMobile } from "@/components/normalize/ErrorHistoryMobile";
import AnalysisResult from "@/components/normalize/AnalysisResult";

export default function ErrorFormSplit() {
    const [result, setResult] = useState<AIResult | null>(null);
    const [loading, setLoading] = useState(false);
    const [input, setInput] = useState("");

    async function handleFormSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setLoading(true);

        const formData = new FormData(e.currentTarget);

        try {
            const response = await normalizeError(formData);
            setResult(response);
        } catch {
            setResult(null);
        } finally {
            setLoading(false);
        }
    }

    /* Auto-scroll to result on mobile */
    useEffect(() => {
        if (result) {
            document
                .getElementById("result-panel")
                ?.scrollIntoView({ behavior: "smooth" });
        }
    }, [result]);

    return (
        <div
            className="
        grid
        h-[calc(100vh-140px)]
        grid-cols-1
        gap-4
        px-2

        md:grid-cols-2
        md:px-4


        lg:grid-cols-[280px_1fr_1fr]
      "
        >
            {/* DESKTOP HISTORY */}
            <div className="hidden lg:block">
                <ErrorHistorySidebar onSelect={setResult} />
            </div>

            {/* INPUT PANEL */}
            <div className="flex h-full flex-col rounded-xl border border-white/10 bg-black/30 p-4 md:p-6">
                {/* Mobile History Button */}
                <div className="lg:hidden mb-3">
                    <ErrorHistoryMobile onSelect={setResult} />
                </div>

                <form
                    onSubmit={handleFormSubmit}
                    className="flex flex-1 flex-col gap-4"
                >
                    <div className="flex items-center justify-between">
                        <label className="text-xs font-semibold uppercase tracking-wider text-white/40">
                            Raw Stack Trace
                        </label>

                        {result && (
                            <Button
                                type="button"
                                variant="ghost"
                                size="sm"
                                onClick={() => {
                                    setResult(null);
                                    setInput("");
                                }}
                                className="h-7 text-xs text-red-400"
                            >
                                <RotateCcw className="mr-1 h-3 w-3" />
                                Clear
                            </Button>
                        )}
                    </div>

                    <Textarea
                        name="stackTrace"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Paste terminal error here..."
                        required
                        className="
              flex-1
              resize-none
              rounded-lg
              border border-white/10
              bg-black/40
              p-4
              text-sm
              font-mono
              text-white
              leading-relaxed
              focus-visible:ring-blue-500/50
            "
                    />

                    <Button
                        type="submit"
                        disabled={loading || !input}
                        className="h-12 w-full bg-blue-600 hover:bg-blue-700"
                    >
                        {loading ? (
                            <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                Gemini is thinking...
                            </>
                        ) : (
                            <>
                                <Sparkles className="mr-2 h-4 w-4" />
                                Analyze Trace
                            </>
                        )}
                    </Button>
                </form>
            </div>

            {/* RESULT PANEL */}
            <div
                id="result-panel"
                className="h-full overflow-y-auto rounded-xl border border-white/10 bg-gradient-to-br from-transparent to-blue-950/10 p-4 md:p-6"
            >
                {loading ? (
                    <ResultSkeleton />
                ) : result ? (
                    <AnalysisResult result={result} />
                ) : (
                    <EmptyState />
                )}
            </div>
        </div>
    );
}

function EmptyState() {
    return (
        <div className="flex h-full flex-col items-center justify-center text-center opacity-30">
            <Ghost className="mb-4 h-14 w-14" />
            <p className="text-lg font-medium">No analysis yet</p>
            <p className="text-sm">Submit an error to begin</p>
        </div>
    );
}

function ResultSkeleton() {
    return (
        <div className="space-y-6">
            <Skeleton className="h-4 w-32 bg-white/5" />
            <Skeleton className="h-8 w-full bg-white/10" />
            <Skeleton className="h-[200px] w-full rounded-xl bg-white/5" />
            <Skeleton className="h-[300px] w-full rounded-xl bg-white/5" />
        </div>
    );
}

