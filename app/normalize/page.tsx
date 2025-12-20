import ErrorForm from "@/components/normalize/ErrorForm";
import {useAuth} from "@clerk/nextjs";

export default function NormalizePage() {

    return (
        <main className="home min-h-screen pt-16 flex flex-col items-center">
            <div className="p-0 mb-4">
                <h1 className="text-3xl font-bold text-center text-cyan-400">Error Normalizer</h1>
                <p className="text-sm text-muted-foreground text-center">Paste your trace on the left, get the fix on the right.</p>
            </div>
            <div className=' xs:ml-0 mb-10'>
                <div className="overflow-y-scroll w-[calc(100vw-100px)] bg-black/40 backdrop-blur-md px-2">
                    <ErrorForm />
                </div>
            </div>
        </main>
    );
}