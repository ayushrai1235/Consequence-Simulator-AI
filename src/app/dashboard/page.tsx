"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function Dashboard() {
    const [policies, setPolicies] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch("/api/policies")
            .then((res) => res.json())
            .then((data) => {
                setPolicies(data);
                setLoading(false);
            })
            .catch((err) => {
                console.error(err);
                setLoading(false);
            });
    }, []);

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold text-white">Policy Monitor</h1>
                <Link
                    href="/upload"
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium"
                >
                    + Simulate New Policy
                </Link>
            </div>

            {loading ? (
                <div className="text-center text-slate-400 py-20">Loading policies...</div>
            ) : policies.length === 0 ? (
                <div className="text-center py-20 bg-slate-900 rounded-lg border border-slate-800">
                    <p className="text-slate-400 mb-4">No policies tracked yet.</p>
                    <Link href="/upload" className="text-blue-400 hover:text-blue-300 underline">
                        Start by uploading a policy draft
                    </Link>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {policies.map((policy: any) => (
                        <div key={policy.id} className="bg-slate-900 border border-slate-800 rounded-xl p-6 hover:border-slate-700 transition-all">
                            <div className="flex justify-between items-start mb-4">
                                <span className={`px-2 py-1 text-xs font-semibold rounded ${policy.analysis?.riskScore > 70 ? "bg-red-900 text-red-200" :
                                        policy.analysis?.riskScore > 30 ? "bg-yellow-900 text-yellow-200" :
                                            "bg-green-900 text-green-200"
                                    }`}>
                                    {policy.analysis?.riskLabel || "Unknown Risk"}
                                </span>
                                <span className="text-xs text-slate-500">{new Date(policy.createdAt).toLocaleDateString()}</span>
                            </div>
                            <h3 className="text-lg font-bold text-white mb-2 line-clamp-2">{policy.meta?.title || "Untitled Policy"}</h3>
                            <p className="text-slate-400 text-sm mb-4 line-clamp-3">{policy.meta?.summary || "No summary available."}</p>

                            <Link
                                href={`/policy/${policy.id}`} // We need to implement this page to show details
                                className="text-blue-400 text-sm font-medium hover:text-blue-300"
                            >
                                View Full Simulation &rarr;
                            </Link>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
