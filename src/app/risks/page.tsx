import { MOCK_SIMULATIONS, MOCK_POLICIES } from "@/lib/mock-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { AlertTriangle, ArrowRight } from "lucide-react";

export default function RisksPage() {
    // Filter for high/critical risk
    const highRiskIds = Object.values(MOCK_SIMULATIONS)
        .filter(s => s.riskLevel === "High" || s.riskLevel === "Critical")
        .map(s => s.policyId);

    // Get policy details for these
    const highRiskPolicies = MOCK_POLICIES.filter(p => highRiskIds.includes(p.id));

    // If mock data doesn't align (id mismatch), fallback to allow demo to show something
    const displayPolicies = highRiskPolicies.length > 0 ? highRiskPolicies : [MOCK_POLICIES[0]];

    return (
        <div className="space-y-6">
            <div className="flex items-center gap-2">
                <AlertTriangle className="h-8 w-8 text-red-500" />
                <h1 className="text-3xl font-bold tracking-tight text-white/90">High Risk Alerts</h1>
            </div>
            <p className="text-muted-foreground">
                Policies flagged with High or Critical risk scores requiring immediate attention.
            </p>

            <div className="grid gap-4">
                {displayPolicies.map((policy) => (
                    <Card key={policy.id} className="glass-card border-l-4 border-l-red-500 bg-red-500/5 hover:bg-red-500/10 transition-colors">
                        <CardContent className="p-6">
                            <div className="flex justify-between items-start">
                                <div className="space-y-2">
                                    <div className="flex items-center gap-2">
                                        <Badge variant="riskHigh">High Risk</Badge>
                                        <span className="text-xs text-muted-foreground">Detected Today</span>
                                    </div>
                                    <h3 className="text-xl font-bold">{policy.title}</h3>
                                    <p className="text-sm text-muted-foreground">{policy.summary}</p>
                                </div>
                                <Link href={`/policy/${policy.id}`}>
                                    <Button variant="ghost" className="text-red-400 hover:text-red-300 hover:bg-red-950/20">
                                        View Analysis <ArrowRight className="ml-2 h-4 w-4" />
                                    </Button>
                                </Link>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}

import { Button } from "@/components/ui/button";
