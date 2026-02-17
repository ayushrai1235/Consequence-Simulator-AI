export function calculateRiskScore(impacts: { severity: number }[]): number {
    if (impacts.length === 0) return 0;
    const totalSeverity = impacts.reduce((sum, i) => sum + i.severity, 0);
    return Math.min(100, (totalSeverity / impacts.length) * 10);
}

export function getRiskLabel(score: number): "Low" | "Medium" | "High" {
    if (score < 30) return "Low";
    if (score < 70) return "Medium";
    return "High";
}
