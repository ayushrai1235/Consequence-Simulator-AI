import crypto from "crypto";

export function generateContentHash(content: string): string {
    return crypto.createHash("sha256").update(content).digest("hex");
}

export function hasChanged(oldHash: string, newContent: string): boolean {
    const newHash = generateContentHash(newContent);
    return oldHash !== newHash;
}
