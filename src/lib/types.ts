export interface Policy {
    id: string;
    title: string;
    summary: string;
    source: string; // "Government Gazette", "NGO Report"
    datePublished: string;
    status: "Draft" | "Active" | "Under Review";
    contentRaw: string; // The full text
    url?: string;
    category: "Environment" | "Economy" | "Social" | "Health" | "Technology";
}

export interface SimulationResult {
    policyId: string;
    summary: string;
    riskScore: number; // 0-100
    riskLevel: "Low" | "Medium" | "High" | "Critical";
    directEffects: Effect[];
    secondOrderEffects: Effect[];
    longTermEffects: Effect[];
    stakeholders: StakeholderImpact[];
    timeline: TimelineEvent[];
}

export interface Effect {
    description: string;
    impactType: "Positive" | "Negative" | "Neutral";
    domain: "Social" | "Economic" | "Environmental" | "Ethical";
}

export interface StakeholderImpact {
    group: string; // e.g., "Small Business Owners"
    impact: string;
    sentiment: "Positive" | "Negative" | "Mixed";
}

export interface TimelineEvent {
    timeframe: string; // "Immediate", "3 Months", "1 Year"
    description: string;
    impactLevel: "Low" | "Medium" | "High";
}
