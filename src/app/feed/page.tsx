import { MOCK_POLICIES } from "@/lib/mock-data";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { ArrowRight, FileText } from "lucide-react";

export default function FeedPage() {
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold tracking-tight text-white/90">Policy Feed</h1>
                <Badge variant="outline" className="text-muted-foreground">
                    {MOCK_POLICIES.length} Documents Found
                </Badge>
            </div>

            <div className="grid gap-4">
                {MOCK_POLICIES.map((policy) => (
                    <Card key={policy.id} className="glass-card hover:bg-white/5 transition-colors">
                        <CardContent className="p-6 flex flex-col md:flex-row gap-4 justify-between items-start">
                            <div className="space-y-2 flex-1">
                                <div className="flex items-center gap-2">
                                    <Badge variant={policy.status === "Draft" ? "secondary" : "default"}>
                                        {policy.status}
                                    </Badge>
                                    <span className="text-xs text-muted-foreground">{policy.category}</span>
                                </div>
                                <h3 className="text-lg font-semibold text-white">{policy.title}</h3>
                                <p className="text-sm text-muted-foreground line-clamp-2">{policy.summary}</p>
                                <div className="flex items-center gap-4 text-xs text-muted-foreground pt-2">
                                    <span>{policy.source}</span>
                                    <span>{policy.datePublished}</span>
                                </div>
                            </div>

                            <div className="flex items-center self-center">
                                <Link href={`/policy/${policy.id}`}>
                                    <Badge variant="outline" className="px-4 py-2 h-auto text-sm cursor-pointer hover:bg-primary hover:text-white transition-colors">
                                        Analyze Impact <ArrowRight className="ml-2 h-4 w-4" />
                                    </Badge>
                                </Link>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}
