"use server"

import {auth} from "@clerk/nextjs/server";
import {db} from "@/db/index";
import {errorAnalysis} from "@/db/schema";
import {desc, eq} from "drizzle-orm";
import {AIResult} from "@/lib/types/AIResult";
import {redirect} from "next/navigation";

export type ErrorHistoryItem = {
    id: string;
    rawStackTrace: string;
    createdAt: Date;
}

export async function getErrorHistory(): Promise<ErrorHistoryItem[]> {
    const {userId} = await auth();
    if (!userId) {
        redirect("/sign-in")
    }
    return db.select(
        {
            id: errorAnalysis.id,
            rawStackTrace: errorAnalysis.rawStackTrace,
            createdAt: errorAnalysis.createdAt,
        }
    ).from(errorAnalysis)
        .where(eq(errorAnalysis.userId, userId))
        .orderBy(desc(errorAnalysis.createdAt))
        .limit(30);
}

export async function getErrorById(id: string): Promise<AIResult> {
    const { userId } = await auth();
    if (!userId) throw new Error("Unauthorized");

    const rows = await db
        .select({
            simpleExplanation: errorAnalysis.simpleActions,
            actionSteps: errorAnalysis.actionSteps,
            modifiedCode: errorAnalysis.modifiedCode,
        })
        .from(errorAnalysis)
        .where(eq(errorAnalysis.id, id))
        .limit(1);

    if (rows.length === 0) {
        throw new Error("Not found");
    }

    return rows[0];
}