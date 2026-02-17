"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { runSimulationAction } from "@/actions/simulate-policy";
import { SimulationResult } from "@/lib/types";
import { Loader2, Play } from "lucide-react";
import { ConsequenceSim } from "@/components/policy/ConsequenceSim";

export default function SimulatePage() {
    const [text, setText] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [result, setResult] = useState<SimulationResult | null>(null);

    const handleSimulate = async () => {
        if (!text) return;
        setIsLoading(true);
        setResult(null);
        try {
            const res = await runSimulationAction(text);
            if (res.success && res.data) {
                setResult(res.data);
            } else {
                console.error(res.error);
                alert(`Simulation failed: ${res.error || "Unknown error"}`);
            }
        } catch (e) {
            console.error(e);
            alert("Simulation failed. See console.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="space-y-6 max-w-5xl mx-auto">
            <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tight text-white/90">Simulation Sandbox</h1>
                <p className="text-muted-foreground">
                    Manually paste policy text to run an isolated impact simulation.
                </p>
            </div>

            <Card className="glass-card">
                <CardHeader>
                    <CardTitle>Input Policy Draft</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <textarea
                        className="w-full min-h-[200px] p-4 rounded-md bg-black/20 border border-white/10 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                        placeholder="Paste regulatory text here..."
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                    />
                    <div className="flex justify-end">
                        <Button onClick={handleSimulate} disabled={isLoading || !text}>
                            {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Play className="mr-2 h-4 w-4" />}
                            Run Simulation
                        </Button>
                    </div>
                </CardContent>
            </Card>

            {result && (
                <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <Card className="glass-card border-l-4 border-l-primary mb-8">
                        <CardHeader>
                            <CardTitle>Analysis Results</CardTitle>
                            <CardDescription>{result.summary}</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <ConsequenceSim simulation={result} />
                        </CardContent>
                    </Card>
                </div>
            )}
        </div>
    );
}
