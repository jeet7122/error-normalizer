import {CheckCircle2, AlertCircle, ArrowRightIcon} from "lucide-react";

export default function ErrorPreview() {
    return (
        <div className="w-full max-w-5xl mx-auto px-4 py-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">

                {/* Left Side: The "Scary" Raw Error */}
                <div className="relative group">
                    <div className="absolute -top-3 left-4 z-10">
            <span className="bg-red-500 text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded shadow-lg">
              Raw Stack Trace
            </span>
                    </div>
                    <div
                        className="bg-black/60 border border-white/10 rounded-xl p-6 font-mono text-sm backdrop-blur-md shadow-2xl">
                        <div className="flex gap-1.5 mb-4">
                            <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50"/>
                            <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/50"/>
                            <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/50"/>
                        </div>
                        <div className="space-y-2 opacity-80">
                            <p className="text-red-400">Uncaught TypeError: Cannot read properties of undefined
                                (reading &apos;map&apos;)</p>
                            <p className="text-gray-500 pl-4">at Dashboard (dashboard.tsx:42:12)</p>
                            <p className="text-gray-500 pl-4">at renderWithHooks (react-dom.development.js:16305:18)</p>
                            <p className="text-gray-500 pl-4">at mountIndeterminateComponent
                                (react-dom.development.js:20074:13)</p>
                        </div>
                    </div>
                </div>

                {/* The Connector (Visible on Desktop) */}
                <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 justify-center items-center z-20">
                    <ArrowRightIcon size={50} className="text-white"/>
                </div>

                {/* Right Side: Gemini's "Normalized" Output */}
                <div className="relative group">
                    <div className="absolute -top-3 left-4 z-10">
            <span
                className="bg-blue-600 text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded shadow-lg flex items-center gap-1">
              Gemini AI Result
            </span>
                    </div>
                    <div
                        className="bg-white/10 border border-white/20 rounded-xl p-6 backdrop-blur-xl shadow-2xl ring-1 ring-white/10">
                        <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
                            <AlertCircle className="text-blue-400 w-5 h-5"/>
                            The Fix is Simple
                        </h3>
                        <p className="text-gray-300 text-sm leading-relaxed mb-4">
                            You&apos;re trying to loop through an array called <code
                            className="text-blue-300">data</code>, but it hasn&apos;t loaded yet.
                        </p>
                        <div className="bg-black/40 rounded-lg p-3 border border-white/5">
                            <p className="text-xs text-gray-400 mb-2 italic">// Quick fix:</p>
                            <code className="text-xs text-green-400">
                                {`{data?.map(item => ...)}`}
                            </code>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}