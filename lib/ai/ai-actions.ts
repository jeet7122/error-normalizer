"use server";

import { GoogleGenAI } from "@google/genai";
import { hashTrace } from "@/lib/helpers/Crypto";
import { kv } from "@vercel/kv";
import { db } from "@/db";
import { eq } from "drizzle-orm";
import { errorAnalysis } from "@/db/schema";
import { AIResult } from "@/lib/types/AIResult";
import { auth } from "@clerk/nextjs/server";
import {redirect} from "next/navigation";

const ai = new GoogleGenAI({});

export async function normalizeError(formData: FormData): Promise<AIResult> {
    const { userId, isAuthenticated } = await auth();
    if (!isAuthenticated) {
        redirect('/sign-in')
    }

    const stackTrace = formData.get("stackTrace") as string;
    if (!stackTrace || stackTrace.length < 10) {
        throw new Error("Invalid stack trace");
    }

    const hash = hashTrace(stackTrace);

    /** 1️⃣ Cache */
    // const cached = await kv.get<AIResult>(`error:${hash}`);
    // if (cached) return cached;

    /** 2️⃣ DB */
    const existing = await db
        .select({
            simpleExplanation: errorAnalysis.simpleActions,
            actionSteps: errorAnalysis.actionSteps,
            modifiedCode: errorAnalysis.modifiedCode,
        })
        .from(errorAnalysis)
        .where(eq(errorAnalysis.inputHash, hash))
        .limit(1);

    if (existing.length > 0) {
        const result: AIResult = existing[0];
        // await kv.set(`error:${hash}`, result, { ex: 60 * 60 * 24 * 14 });
        return result;
    }

    /** 3️⃣ Gemini */
    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: `
      You are an expert developer helping a beginner.
      Return ONLY valid json in this exact shape:
      {
        "simpleExplanation": string,
        "actionSteps": string[],
        "modifiedCode": {
          "language": string,
          "code": string
        } | null
      }
      Rules:
      - No markdown
      - No backticks
      - If no code changes needed, set modifiedCode to null

      Error:
      ${stackTrace}
    `,
    });

    const parsed: AIResult = JSON.parse(response.text!);

    /** 4️⃣ Save */
    await db.insert(errorAnalysis).values({
        userId,
        inputHash: hash,
        rawStackTrace: stackTrace,
        simpleActions: parsed.simpleExplanation,
        actionSteps: parsed.actionSteps,
        modifiedCode: parsed.modifiedCode,
    });

    // await kv.set(`error:${hash}`, parsed, { ex: 60 * 60 * 24 * 14 });

    return parsed;
}
