import { NextRequest, NextResponse } from "next/server";

// MOCK DATABASE
import { addPolicy, getPolicies } from "@/lib/store";

export async function GET() {
    return NextResponse.json(getPolicies());
}

export async function POST(req: NextRequest) {
    try {
        const policy = await req.json();
        policy.id = Math.random().toString(36).substring(7);
        policy.createdAt = new Date().toISOString();
        addPolicy(policy);
        return NextResponse.json(policy);
    } catch (error) {
        return NextResponse.json({ error: "Failed to save policy" }, { status: 500 });
    }
}
