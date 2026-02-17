export function detectAnomalies(policyText: string): string[] {
    // Placeholder for advanced anomaly detection
    // Could check for unusual keywords, hidden clauses, etc.
    const anomalies: string[] = [];
    if (policyText.toLowerCase().includes("urgent") && policyText.toLowerCase().includes("quiet")) {
        anomalies.push("Potential 'Quiet Implementation' detected.");
    }
    return anomalies;
}
