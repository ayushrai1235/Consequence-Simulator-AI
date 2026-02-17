import { Badge } from "@/components/ui/badge";
import { Policy } from "@/lib/types";
import { ArrowLeft, Calendar, Link as LinkIcon } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { SimulationTrigger } from "@/components/policy/SimulationTrigger";

export function PolicyHeader({ policy }: { policy: Policy }) {
    return (
        <div className="space-y-4">
            <div className="flex items-center gap-2 text-muted-foreground">
                <Link href="/">
                    <Button variant="ghost" size="sm" className="pl-0 gap-1">
                        <ArrowLeft className="h-4 w-4" /> Back to Feed
                    </Button>
                </Link>
            </div>

            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                <div className="space-y-2">
                    <div className="flex items-center gap-2">
                        <Badge variant="outline">{policy.category}</Badge>
                        <Badge variant={policy.status === "Draft" ? "secondary" : "default"}>{policy.status}</Badge>
                    </div>
                    <h1 className="text-3xl font-bold tracking-tight text-white">{policy.title}</h1>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" /> Published: {policy.datePublished}
                        </span>
                        <span className="flex items-center gap-1">
                            Building: {policy.source}
                        </span>
                        {policy.url && (
                            <a href={policy.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-primary hover:underline">
                                <LinkIcon className="h-3 w-3" /> View Source
                            </a>
                        )}
                    </div>
                </div>

                <div className="flex gap-2">
                    <Button variant="outline">Export PDF</Button>
                    <SimulationTrigger policyText={policy.contentRaw || policy.summary} />
                </div>
            </div>

            <div className="bg-card/50 p-4 rounded-lg border border-border/50">
                <h3 className="font-semibold mb-1">Executive Summary</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                    {policy.summary}
                </p>
            </div>
        </div>
    );
}
