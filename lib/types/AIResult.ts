export type AIResult = {
    simpleExplanation: string;
    actionSteps: string[];
    modifiedCode: {
        language: string;
        code: string;
    } | null;
}