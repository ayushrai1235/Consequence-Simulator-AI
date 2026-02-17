import { model } from "../ai/geminiClient";

export interface ParsedPolicy {
    title: string;
    summary: string;
    domain: string;
    keyActions: string[];
    rawText: string;
}

export async function parsePolicyDocument(text: string): Promise<ParsedPolicy> {
    // 1. Basic Rule-Based Extraction (e.g., Title if obvious)
    const titleMatch = text.match(/^#\s+(.+)$/m) || text.match(/^Title:\s+(.+)$/m);
    const derivedTitle = titleMatch ? titleMatch[1] : "Untitled Policy";

    // 2. Gemini Semantic Extraction
    const prompt = `
    Analyze the following policy text and extract structured information.
    
    Text: "${text.substring(0, 10000)}..." // Limit context window if needed

    Return JSON:
    {
      "title": "Policy Title",
      "summary": "Brief summary...",
      "domain": "Healthcare/Environment/etc.",
      "keyActions": ["Action 1", "Action 2"]
    }
  `;

    try {
        const result = await model.generateContent(prompt);
        const response = await result.response;
        const cleanText = response.text().replace(/```json/g, "").replace(/```/g, "").trim();
        const data = JSON.parse(cleanText);

        return {
            ...data,
            rawText: text,
            title: data.title || derivedTitle
        };
    } catch (e) {
        console.error("Gemini parsing failed, falling back to basic extraction", e);
        return {
            title: derivedTitle,
            summary: "Auto-parsing failed.",
            domain: "Unknown",
            keyActions: [],
            rawText: text
        };
    }
}
