import { model } from "../ai/geminiClient";

export interface StakeholderImpact {
    name: string;
    impactType: "Positive" | "Negative" | "Neutral";
    description: string;
}

export async function extractStakeholders(policyText: string): Promise<StakeholderImpact[]> {
    const prompt = `
    Identify all stakeholders affected by this policy.
    
    Policy: "${policyText.substring(0, 5000)}..."

    Return JSON array:
    [
      { "name": "Stakeholder Name", "impactType": "Positive/Negative/Neutral", "description": "How they are affected" }
    ]
  `;

    try {
        const result = await model.generateContent(prompt);
        const response = await result.response;
        const cleanText = response.text().replace(/```json/g, "").replace(/```/g, "").trim();
        return JSON.parse(cleanText) as StakeholderImpact[];
    } catch (e) {
        console.error("Stakeholder extraction failed", e);
        return [];
    }
}
