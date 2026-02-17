import { NextRequest, NextResponse } from "next/server";
import { simulatePolicyConsequences } from "@/lib/ai/consequenceEngine";
import { parsePolicyDocument } from "@/lib/nlp/policyParser";
import { extractStakeholders } from "@/lib/nlp/stakeholderExtractor";
import { calculateRiskScore, getRiskLabel } from "@/lib/risk/riskScorer";
import { detectAnomalies } from "@/lib/risk/anomalyDetector";

export async function POST(req: NextRequest) {
    try {
        const { text, fileContent } = await req.json();
        const policyText = text || fileContent; // Support raw text or file content

        if (!policyText) {
            return NextResponse.json({ error: "No policy text provided" }, { status: 400 });
        }

        // Parallel Execution for Speed
        const [parsedPolicy, simulation, stakeholders, anomalies] = await Promise.all([
            parsePolicyDocument(policyText),
            simulatePolicyConsequences(policyText),
            extractStakeholders(policyText),
            detectAnomalies(policyText)
        ]);

        // Calculate Risk Score
        // For demo, we assume simulation.riskAnalysis gives a rough level, but we can refine it.
        // Let's use the simulation.riskAnalysis level to map to a score for now.
        let riskScore = 50;
        if (simulation.riskAnalysis.level === "High") riskScore = 85;
        if (simulation.riskAnalysis.level === "Low") riskScore = 15;

        // Enhance Simulation Result
        const response = {
            meta: parsedPolicy,
            analysis: {
                ...simulation,
                stakeholders, // Use the dedicated extractor's detailed list
                anomalies,
                riskScore,
                riskLabel: simulation.riskAnalysis.level
            }
        };

        return NextResponse.json(response);

    } catch (error) {
        console.error("Simulation API Error:", error);
        return NextResponse.json({ error: "Simulation failed" }, { status: 500 });
    }
}
