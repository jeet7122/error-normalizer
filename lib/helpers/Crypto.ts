import crypto from 'crypto'

export function normalizeStackTrace(input: string) {
    return input
        .toLowerCase()
        .replace(/\s+/g, " ")
        .replace(/:\d+:\d+/g, "")
        .trim();
}

export function hashTrace(input: string) {
    return crypto
        .createHash("sha256")
        .update(normalizeStackTrace(input))
        .digest("hex")
}
