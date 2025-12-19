"use server"

import {GoogleGenAI} from "@google/genai";

const ai = new GoogleGenAI({})

export async function normalizeError(formData: FormData) {
    const stackTrace = formData.get("stackTrace") as string;
    if (!stackTrace || stackTrace.length < 10) {
        throw new Error("Please provide a valid stack trace.");
    }

    try {
        const prompt = `
      You are an expert developer helping a beginner. 
      Analyze this stack trace and provide:
      1. A "Simple Explanation" (what actually happened in plain English).
      2. "Action Steps" (bullet points on how to fix it).
      3. "Modified Code" (if applicable).
      Keep it encouraging. Here is the error:
      ${stackTrace}
    `;
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
        });
        console.log(response.text);
        return response.text;
    }
    catch (error) {
        console.error("Gemini Error:", error);
        return "Sorry, I couldn't process that error. Please try again.";
    }
}
