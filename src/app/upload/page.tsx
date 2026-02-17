"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function UploadPage() {
    const [text, setText] = useState("");
    const [isSimulating, setIsSimulating] = useState(false);
    const router = useRouter();

    const handleSimulate = async () => {
        if (!text.trim()) return;

        setIsSimulating(true);
        try {
            // 1. Run Simulation
            const simRes = await fetch("/api/simulate", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ text }),
            });
            const simulationData = await simRes.json();

            if (simulationData.error) throw new Error(simulationData.error);

            // 2. Save Policy to "DB"
            const saveRes = await fetch("/api/policies", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(simulationData),
            });

            if (saveRes.ok) {
                router.push("/dashboard"); // Redirect to dashboard to see the new policy
            }
        } catch (err) {
            console.error("Simulation failed", err);
            alert("Simulation failed. Please try again.");
        } finally {
            setIsSimulating(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto px-4 py-12">
            <div className="text-center mb-10">
                <h1 className="text-3xl font-bold text-white mb-4">Simulate Policy Consequences</h1>
                <p className="text-slate-400">Paste your policy draft below to let Gemini analyze its immediate, second-order, and long-term impacts.</p>
            </div>

            <div className="bg-slate-900 p-6 rounded-xl border border-slate-800">
                <label className="block text-sm font-medium text-slate-300 mb-2">Policy Text / Draft</label>
                <textarea
                    className="w-full h-64 bg-slate-950 border border-slate-800 rounded-lg p-4 text-slate-200 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    placeholder="Paste policy text here..."
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                />

                <div className="mt-6 flex justify-end">
                    <button
                        onClick={handleSimulate}
                        disabled={isSimulating || !text}
                        className={`px-6 py-3 rounded-lg font-bold text-white transition-all ${isSimulating || !text
                                ? "bg-slate-700 cursor-not-allowed"
                                : "bg-blue-600 hover:bg-blue-700 shadow-lg hover:shadow-blue-500/20"
                            }`}
                    >
                        {isSimulating ? (
                            <span className="flex items-center">
                                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                                Running Simulation...
                            </span>
                        ) : "Run Simulation"}
                    </button>
                </div>
            </div>
        </div>
    );
}
