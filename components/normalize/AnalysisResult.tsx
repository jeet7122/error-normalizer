import {AIResult} from "@/lib/types/AIResult";

export default function AnalysisResult({ result }: { result: AIResult }) {
    return (
        <div className="animate-in fade-in slide-in-from-right-4 duration-300">
            <div className="mb-6 flex items-center gap-2">
                <div className="h-2 w-2 animate-pulse rounded-full bg-green-500" />
                <h2 className="text-base font-semibold tracking-tight text-blue-400 md:text-lg">
                    Analysis Complete
                </h2>
            </div>

            <div className="prose prose-invert max-w-none">
                <p className="border-l-2 border-blue-500/30 pl-4 text-gray-200">
                    {result.simpleExplanation}
                </p>

                <h3 className="mt-6 text-xl text-white/70">Action Steps</h3>

                <ul className="mt-2 list-disc rounded-lg bg-white/80 px-6 py-4 text-slate-900">
                    {result.actionSteps.map((step, i) => (
                        <li key={i}>{step}</li>
                    ))}
                </ul>

                {result.modifiedCode && (
                    <div className="mt-6">
                        <h3 className="text-xl text-white/70">Code Solution</h3>
                        <pre className="mt-2 overflow-x-auto rounded-xl bg-white/90 p-4">
                            <span className='text-slate-700 block'>{result.modifiedCode.language}</span>
              <code className="text-sm font-mono text-slate-900">
                {result.modifiedCode.code}
              </code>
            </pre>
                    </div>
                )}
            </div>
        </div>
    );
}
