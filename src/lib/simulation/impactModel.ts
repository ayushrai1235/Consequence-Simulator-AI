export type ImpactCategory = "Social" | "Economic" | "Environmental" | "Ethical";

export interface ImpactNode {
    category: ImpactCategory;
    description: string;
    severity: number; // 1-10
}

export function classifyImpact(description: string): ImpactCategory {
    // In a real app, this would use AI. For now, simple keywords.
    const lower = description.toLowerCase();
    if (lower.includes("cost") || lower.includes("price") || lower.includes("economy")) return "Economic";
    if (lower.includes("environment") || lower.includes("climate") || lower.includes("pollution")) return "Environmental";
    if (lower.includes("privacy") || lower.includes("rights") || lower.includes("fairness")) return "Ethical";
    return "Social";
}
