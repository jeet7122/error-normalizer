"use client";

import { useEffect, useState } from "react";

import { Skeleton } from "@/components/ui/skeleton";
import { Clock } from "lucide-react";
import { AIResult } from "@/lib/types/AIResult";
import {getErrorById, getErrorHistory} from "@/db/error-selects";

type Props = {
    onSelect: (result: AIResult) => void;
};

type HistoryItem = {
    id: string;
    rawStackTrace: string;
    createdAt: Date;
};

export function ErrorHistorySidebar({ onSelect }: Props) {
    const [history, setHistory] = useState<HistoryItem[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        getErrorHistory()
            .then(setHistory)
            .finally(() => setLoading(false));
    }, []);

    async function handleSelect(id: string) {
        const result = await getErrorById(id);
        onSelect(result);
    }

    return (
        <div className="p-4 border-r border-white/10 bg-black/30 h-full overflow-y-auto">
            <div className="flex items-center gap-2 mb-4">
                <Clock className="h-4 w-4 text-blue-400" />
                <h3 className="text-sm font-semibold text-white/70 uppercase tracking-wide">
                    Previous Chats
                </h3>
            </div>

            {loading ? (
                <div className="space-y-3">
                    <Skeleton className="h-10 w-full bg-white/5" />
                    <Skeleton className="h-10 w-full bg-white/5" />
                    <Skeleton className="h-10 w-full bg-white/5" />
                </div>
            ) : history.length === 0 ? (
                <p className="text-xs text-white/30">No previous errors yet.</p>
            ) : (
                <ul className="space-y-2">
                    {history.map((item) => (
                        <li
                            key={item.id}
                            onClick={() => handleSelect(item.id)}
                            className="cursor-pointer rounded-md border border-white/5 bg-black/40 p-3 hover:bg-blue-600/20 transition"
                        >
                            <p className="text-xs text-white/80 line-clamp-2 font-mono">
                                {item.rawStackTrace}
                            </p>
                            <span className="text-[10px] text-white/30">
                {new Date(item.createdAt).toLocaleString()}
              </span>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}
