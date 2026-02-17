import { model } from "./geminiClient";

interface SimulationResult {
    summary: string;
    directEffects: string[];
    secondOrderEffects: string[];
    longTermImpacts: string[];
    stakeholders: string[];
    riskAnalysis: {
        level: "Low" | "Medium" | "High";
        justification: string;
    };
}

export async function simulatePolicyConsequences(policyText: string): Promise<SimulationResult> {
    const prompt = `
    You are an expert policy analyst and futurist. Analyze the following draft public policy and simulate its real-world consequences.
    
    Policy Text:
    "${policyText}"

    Your task is to:
    1. Summarize the policy in plain language.
    2. Identify Direct Effects (immediate outcomes).
    3. Identify Second-Order Effects (indirect chain reactions).
    4. Predict Long-Term Impacts (6 months - 3 years) across Social, Economic, Environmental, and Ethical dimensions.
    5. Identify affected Stakeholders.
    6. Assess the Risk Level (Low/Medium/High) and provide a justification (focus on ethical risks, intended harm, cost).

    Return the response in the following JSON format:
    {
      "summary": "...",
      "directEffects": ["..."],
      "secondOrderEffects": ["..."],
      "longTermImpacts": ["..."],
      "stakeholders": ["..."],
      "riskAnalysis": {
        "level": "Low" | "Medium" | "High",
        "justification": "..."
      }
    }
    Ensure the language is neutral, unbiased, and easy to understand for non-technical users.
  `;

    try {
        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        // Basic cleanup to ensure JSON parsing if the model adds markdown ticks
        const cleanText = text.replace(/```json/g, "").replace(/```/g, "").trim();

        const data = JSON.parse(cleanText);

        // Defensive Coding: Ensure arrays are actually arrays
        return {
            summary: data.summary || "No summary provided.",
            directEffects: Array.isArray(data.directEffects) ? data.directEffects : [],
            secondOrderEffects: Array.isArray(data.secondOrderEffects) ? data.secondOrderEffects : [],
            longTermImpacts: Array.isArray(data.longTermImpacts) ? data.longTermImpacts : [],
            stakeholders: Array.isArray(data.stakeholders) ? data.stakeholders : [],
            riskAnalysis: data.riskAnalysis || { level: "Unknown", justification: "Analysis failed." }
        } as SimulationResult;
    } catch (error) {
        console.error("Error simulating policy consequences:", error);
        // Return a safe fallback object instead of throwing, so the UI can show something
        return {
            summary: "Simulation failed to generate valid JSON.",
            directEffects: [],
            secondOrderEffects: [],
            longTermImpacts: [],
            stakeholders: [],
            riskAnalysis: { level: "Low", justification: "Error in generation." }
        };
    }
}

export async function explainRisk(risk: string): Promise<string> {
    const prompt = `Explain the following policy risk in simple, plain language for a general audience: "${risk}"`;
    try {
        const result = await model.generateContent(prompt);
        return result.response.text();
    } catch (error) {
        console.error("Error explaining risk:", error);
        return "Could not generate explanation.";
    }
}
