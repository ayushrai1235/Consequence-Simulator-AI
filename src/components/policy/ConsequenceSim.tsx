"use client";

import { SimulationResult, Effect } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, AlertTriangle, TrendingUp, TrendingDown, Minus } from "lucide-react";
import { motion } from "framer-motion";

function ImpactIcon({ type }: { type: Effect["impactType"] }) {
    if (type === "Positive") return <TrendingUp className="h-4 w-4 text-emerald-500" />;
    if (type === "Negative") return <TrendingDown className="h-4 w-4 text-red-500" />;
    return <Minus className="h-4 w-4 text-gray-500" />;
}

export function ConsequenceSim({ simulation }: { simulation: SimulationResult }) {
    return (
        <div className="space-y-8">

            <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold">Impact Chain Analysis</h2>
                <Badge variant={simulation.riskLevel === "High" ? "riskHigh" : "outline"}>
                    Risk Level: {simulation.riskLevel} ({simulation.riskScore}/100)
                </Badge>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
                {/* Direct Effects */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="space-y-3"
                >
                    <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Direct Effects (Immediate)</h3>
                    {simulation.directEffects.map((effect, i) => (
                        <Card key={i} className="glass-card border-none bg-blue-500/5">
                            <CardContent className="p-4 flex gap-3">
                                <ImpactIcon type={effect.impactType} />
                                <div>
                                    <p className="text-sm font-medium">{effect.description}</p>
                                    <span className="text-xs text-muted-foreground">{effect.domain}</span>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </motion.div>

                {/* Second Order */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="space-y-3"
                >
                    <div className="flex items-center gap-2">
                        <ArrowRight className="h-4 w-4 text-muted-foreground" />
                        <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Second-Order Effects</h3>
                    </div>
                    {simulation.secondOrderEffects.map((effect, i) => (
                        <Card key={i} className="glass-card border-none bg-indigo-500/5">
                            <CardContent className="p-4 flex gap-3">
                                <ImpactIcon type={effect.impactType} />
                                <div>
                                    <p className="text-sm font-medium">{effect.description}</p>
                                    <span className="text-xs text-muted-foreground">{effect.domain}</span>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </motion.div>

                {/* Long Term */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="space-y-3"
                >
                    <div className="flex items-center gap-2">
                        <ArrowRight className="h-4 w-4 text-muted-foreground" />
                        <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Long-Term Impacts</h3>
                    </div>
                    {simulation.longTermEffects.map((effect, i) => (
                        <Card key={i} className="glass-card border-none bg-violet-500/5">
                            <CardContent className="p-4 flex gap-3">
                                <ImpactIcon type={effect.impactType} />
                                <div>
                                    <p className="text-sm font-medium">{effect.description}</p>
                                    <span className="text-xs text-muted-foreground">{effect.domain}</span>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </motion.div>
            </div>

        </div>
    );
}
