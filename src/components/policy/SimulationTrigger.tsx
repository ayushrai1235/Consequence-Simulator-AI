"use client";

import { Button } from "@/components/ui/button";
import { runSimulationAction } from "@/actions/simulate-policy";
import { useState } from "react";
import { Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";

export function SimulationTrigger({ policyText }: { policyText: string }) {
    const [isLoading, setIsLoading] = useState(false);
    const router = useRouter();

    const handleRun = async () => {
        setIsLoading(true);
        // In a real app complexity, we'd pass the result up or store it in context/URL state.
        // For this demo, we'll log it or use a simple alert/toast, 
        // but since the mock data is static, we'll just simulate the 'loading' state 
        // and knowing that 'real' implementation would update the state.

        // Actually, to make it visible, we should arguably 'update' the view.
        // But the previous architecture relied on passing data down.
        // Let's call the action to prove it works.
        try {
            const result = await runSimulationAction(policyText);
            console.log("Simulation Result:", result);
            if (result) {
                alert(`Simulation Complete! Risk Score: ${result.riskScore}. Check console for full JSON.`);
            } else {
                alert("Simulation failed. Check API Key?");
            }
        } catch (e) {
            console.error(e);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <Button onClick={handleRun} disabled={isLoading} className="min-w-[180px]">
            {isLoading ? (
                <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Simulating...
                </>
            ) : (
                "Run Live Simulation"
            )}
        </Button>
    );
}
