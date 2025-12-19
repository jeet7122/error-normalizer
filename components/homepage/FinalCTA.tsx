import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";

export default function FinalCTA() {
    return (
        <section className="py-24 px-4">
            <div className="max-w-4xl mx-auto relative group">
                {/* Decorative Glow Background */}
                <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>

                <div className="relative bg-black border border-white/10 rounded-2xl p-8 md:p-16 text-center">
                    <Sparkles className="w-12 h-12 text-blue-400 mx-auto mb-6" />
                    <h2 className="text-3xl md:text-5xl font-bold mb-6 italic">
                        Ready to stop the frustration?
                    </h2>
                    <p className="text-muted-foreground text-lg mb-10 max-w-lg mx-auto">
                        Join 500+ new developers who are turning their terminal errors into learning opportunities.
                    </p>
                    <div className="flex flex-col sm:flex-row justify-center gap-4">
                        <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-10 h-14 text-lg rounded-full">
                            Get Started for Free
                            <ArrowRight className="ml-2 w-5 h-5" />
                        </Button>
                    </div>
                    <p className="mt-6 text-sm text-white/40">
                        No credit card required. Just paste your error and go.
                    </p>
                </div>
            </div>
        </section>
    );
}