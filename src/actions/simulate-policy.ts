"use server";

import { GoogleGenerativeAI, SchemaType, Schema } from "@google/generative-ai";
import { SimulationResult } from "@/lib/types";

// Client initialized inside action to prevent build-time env errors

const schema: Schema = {
    type: SchemaType.OBJECT,
    properties: {
        policyId: { type: SchemaType.STRING },
        summary: { type: SchemaType.STRING },
        riskScore: { type: SchemaType.NUMBER },
        riskLevel: { type: SchemaType.STRING, format: "enum", enum: ["Low", "Medium", "High", "Critical"] },
        directEffects: {
            type: SchemaType.ARRAY,
            items: {
                type: SchemaType.OBJECT,
                properties: {
                    description: { type: SchemaType.STRING },
                    impactType: { type: SchemaType.STRING, format: "enum", enum: ["Positive", "Negative", "Neutral"] },
                    domain: { type: SchemaType.STRING, format: "enum", enum: ["Social", "Economic", "Environmental", "Ethical"] },
                },
                required: ["description", "impactType", "domain"],
            },
        },
        secondOrderEffects: {
            type: SchemaType.ARRAY,
            items: {
                type: SchemaType.OBJECT,
                properties: {
                    description: { type: SchemaType.STRING },
                    impactType: { type: SchemaType.STRING, format: "enum", enum: ["Positive", "Negative", "Neutral"] },
                    domain: { type: SchemaType.STRING, format: "enum", enum: ["Social", "Economic", "Environmental", "Ethical"] },
                },
                required: ["description", "impactType", "domain"],
            },
        },
        longTermEffects: {
            type: SchemaType.ARRAY,
            items: {
                type: SchemaType.OBJECT,
                properties: {
                    description: { type: SchemaType.STRING },
                    impactType: { type: SchemaType.STRING, format: "enum", enum: ["Positive", "Negative", "Neutral"] },
                    domain: { type: SchemaType.STRING, format: "enum", enum: ["Social", "Economic", "Environmental", "Ethical"] },
                },
                required: ["description", "impactType", "domain"],
            },
        },
        stakeholders: {
            type: SchemaType.ARRAY,
            items: {
                type: SchemaType.OBJECT,
                properties: {
                    group: { type: SchemaType.STRING },
                    impact: { type: SchemaType.STRING },
                    sentiment: { type: SchemaType.STRING, format: "enum", enum: ["Positive", "Negative", "Mixed"] },
                },
                required: ["group", "impact", "sentiment"],
            },
        },
        timeline: {
            type: SchemaType.ARRAY,
            items: {
                type: SchemaType.OBJECT,
                properties: {
                    timeframe: { type: SchemaType.STRING },
                    description: { type: SchemaType.STRING },
                    impactLevel: { type: SchemaType.STRING, format: "enum", enum: ["Low", "Medium", "High"] },
                },
                required: ["timeframe", "description", "impactLevel"],
            },
        },
    },
    required: ["policyId", "summary", "riskScore", "riskLevel", "directEffects", "secondOrderEffects", "longTermEffects", "stakeholders", "timeline"],
};

export type ActionResponse = {
    success: boolean;
    data?: SimulationResult;
    error?: string;
};

export async function runSimulationAction(policyText: string): Promise<ActionResponse> {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
        console.warn("GEMINI_API_KEY is not set.");
        return { success: false, error: "GEMINI_API_KEY is not set in environment variables." };
    }

    const genAI = new GoogleGenerativeAI(apiKey);

    // Helper to try generation with fallback
    async function tryGenerate(modelName: string) {
        try {
            const model = genAI.getGenerativeModel({
                model: modelName,
                generationConfig: {
                    responseMimeType: "application/json",
                    responseSchema: schema,
                },
            });

            const prompt = `
            You are an expert policy analyst AI. Analyze the following draft public policy text.
            Simulate its consequences across social, economic, environmental, and ethical dimensions.
            Identify direct effects, second-order (indirect) effects, and long-term impacts (1-3 years).
            Identify key stakeholders and their sentiment.
            Create a timeline of expected events.
            Assign a risk score (0-100) and level based on potential for unintended harm.
            Generate a placeholder policyId (e.g., "sim_generated_id").

            Policy Text:
            "${policyText}"
            `;

            const result = await model.generateContent(prompt);
            return result.response.text();
        } catch (e: any) {
            console.warn(`Model ${modelName} failed:`, e);
            return null;
        }
    }

    try {
        // Try requested model first
        let responseText: string | null = null;
        let usedModel = "gemini-2.0-flash-exp";

        console.log(`Attempting simulation with model: ${usedModel}`);
        responseText = await tryGenerate(usedModel);

        // Fallback to stable 1.5 flash
        if (!responseText) {
            console.log("gemini-2.0-flash-exp failed, falling back to gemini-1.5-flash...");
            usedModel = "gemini-1.5-flash";
            responseText = await tryGenerate(usedModel);
        }

        // Fallback to 1.5 flash latest (sometimes alias helps)
        if (!responseText) {
            console.log("gemini-1.5-flash failed, falling back to gemini-1.5-flash-latest...");
            usedModel = "gemini-1.5-flash-latest";
            responseText = await tryGenerate(usedModel);
        }

        // Fallback to gemini-pro (safest old stable)
        if (!responseText) {
            console.log("gemini-1.5-flash-* failed, falling back to gemini-pro...");
            usedModel = "gemini-pro";
            responseText = await tryGenerate(usedModel);
        }

        if (!responseText) {
            console.error("All model attempts failed.");
            return { success: false, error: "All models failed to generate content. Please check quotas or API key permissions." };
        }

        console.log(`Successfully generated content using model: ${usedModel}`);

        const data = JSON.parse(responseText) as SimulationResult;
        return { success: true, data };

    } catch (error: any) {
        console.error("Simulation failed:", error);
        return { success: false, error: error.message || "Unknown simulation error" };
    }
}
