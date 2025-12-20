"use client";

import { History } from "lucide-react";
import {
    Sheet,
    SheetContent,
    SheetTrigger,
} from "@/components/ui/sheet";
import { ErrorHistorySidebar } from "./ErrorHistorySidebar";

export function ErrorHistoryMobile({ onSelect }: any) {
    return (
        <Sheet>
            <SheetTrigger asChild>
                <button className="flex w-full items-center gap-2 rounded-lg border text-white/60 border-white/10 bg-black/40 px-4 py-3 text-sm">
                    <History className="h-4 w-4" />
                    View History
                </button>
            </SheetTrigger>

            <SheetContent
                side="left"
                className="w-[90vw] bg-black text-white"
            >
                <ErrorHistorySidebar onSelect={onSelect} />
            </SheetContent>
        </Sheet>
    );
}
