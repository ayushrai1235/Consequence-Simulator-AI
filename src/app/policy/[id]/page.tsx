"use client";

import { useEffect, useState } from "react";
import React from "react";
import Link from "next/link";

export default function PolicyDetails({ params }: { params: Promise<{ id: string }> }) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const [policy, setPolicy] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        params.then((unwrappedParams) => {
            fetch(`/api/policies/${unwrappedParams.id}`)
                .then((res) => res.json())
                .then((data) => {
                    setPolicy(data);
                    setLoading(false);
                })
                .catch((err) => {
                    console.error(err);
                    setLoading(false);
                });
        });
    }, [params]);

    if (loading) return <div className="text-center py-20 text-slate-400">Loading analysis...</div>;
    if (!policy || policy.error) return <div className="text-center py-20 text-red-400">Policy not found.</div>;

    const { meta, analysis } = policy;

    return (
        <div className="max-w-7xl mx-auto px-4 py-10">
            {/* Header */}
            <div className="mb-8 border-b border-slate-800 pb-6">
                <div className="flex justify-between items-start mb-4">
                    <Link href="/dashboard" className="text-blue-400 hover:text-blue-300 text-sm mb-4 inline-block">&larr; Back to Dashboard</Link>
                    {analysis?.riskLabel && (
                        <span className={`px-3 py-1 rounded-full text-sm font-bold ${analysis.riskLabel === "High" ? "bg-red-900 text-red-100" :
                            analysis.riskLabel === "Medium" ? "bg-yellow-900 text-yellow-100" : "bg-green-900 text-green-100"
                            }`}>
                            {analysis.riskLabel} Risk
                        </span>
                    )}
                </div>
                <h1 className="text-4xl font-extrabold text-white mb-4">{meta?.title || "Untitled Policy"}</h1>
                <p className="text-lg text-slate-400">{meta?.summary || "No summary available."}</p>
                <div className="mt-4 flex gap-2">
                    {meta?.domain && <span className="bg-slate-800 text-slate-300 px-2 py-1 rounded text-xs">Domain: {meta.domain}</span>}
                    <span className="bg-slate-800 text-slate-300 px-2 py-1 rounded text-xs">Analyzed: {new Date(policy.createdAt).toLocaleDateString()}</span>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Content */}
                <div className="lg:col-span-2 space-y-8">

                    {/* Direct Effects */}
                    <section>
                        <h2 className="text-2xl font-bold text-white mb-4">Direct Effects</h2>
                        <ul className="list-disc pl-5 space-y-2 text-slate-300">
                            {analysis?.directEffects?.map((effect: string, i: number) => (
                                <li key={i}>{effect}</li>
                            ))}
                        </ul>
                    </section>

                    {/* Second Order Effects */}
                    <section className="bg-slate-900 p-6 rounded-xl border border-slate-800">
                        <h2 className="text-2xl font-bold text-blue-400 mb-4">Second-Order Consequences</h2>
                        <div className="space-y-3">
                            {analysis?.secondOrderEffects?.map((effect: string, i: number) => (
                                <div key={i} className="flex gap-3">
                                    <span className="text-blue-500 font-bold">&rarr;</span>
                                    <p className="text-slate-300">{effect}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Long Term Impacts */}
                    <section>
                        <h2 className="text-2xl font-bold text-white mb-4">Long-Term Impact Forecast</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {analysis?.longTermImpacts?.map((impact: string | { dimension: string; impact: string }, i: number) => (
                                <div key={i} className="bg-slate-900 p-4 rounded-lg border border-slate-800">
                                    {typeof impact === 'string' ? (
                                        <p className="text-slate-300 text-sm">{impact}</p>
                                    ) : (
                                        <>
                                            <span className="text-xs font-bold text-blue-400 block mb-1 uppercase">{impact.dimension}</span>
                                            <p className="text-slate-300 text-sm">{impact.impact}</p>
                                        </>
                                    )}
                                </div>
                            ))}
                        </div>
                    </section>
                </div>

                {/* Sidebar */}
                <div className="space-y-6">
                    {/* Risk Analysis */}
                    {analysis?.riskAnalysis && (
                        <div className="bg-red-950/30 border border-red-900/50 p-6 rounded-xl">
                            <h3 className="text-xl font-bold text-red-200 mb-2">Risk Assessment</h3>
                            <p className="text-red-100/80 italic">"{analysis.riskAnalysis.justification}"</p>
                        </div>
                    )}

                    {/* Stakeholders */}
                    <div className="bg-slate-900 p-6 rounded-xl border border-slate-800">
                        <h3 className="text-xl font-bold text-white mb-4">Affected Stakeholders</h3>
                        <div className="space-y-3">
                            {analysis?.stakeholders?.map((stakeholder: any, i: number) => (
                                <div key={i} className="border-b border-slate-800 pb-2 last:border-0 last:pb-0">
                                    <p className="font-semibold text-slate-200">{stakeholder.name || stakeholder}</p>
                                    {stakeholder.impactType && (
                                        <span className={`text-xs px-2 py-0.5 rounded ${stakeholder.impactType === "Negative" ? "bg-red-900 text-red-200" :
                                            stakeholder.impactType === "Positive" ? "bg-green-900 text-green-200" : "bg-slate-700 text-slate-300"
                                            }`}>
                                            {stakeholder.impactType}
                                        </span>
                                    )}
                                    {stakeholder.description && <p className="text-xs text-slate-500 mt-1">{stakeholder.description}</p>}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Anomalies */}
                    {analysis?.anomalies?.length > 0 && (
                        <div className="bg-yellow-950/30 border border-yellow-900/50 p-6 rounded-xl">
                            <h3 className="text-xl font-bold text-yellow-200 mb-2">Anomalies Detected</h3>
                            <ul className="list-disc pl-4 text-yellow-100/80 text-sm space-y-1">
                                {analysis.anomalies.map((a: string, i: number) => <li key={i}>{a}</li>)}
                            </ul>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
