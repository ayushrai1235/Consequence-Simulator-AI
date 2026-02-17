import { NextRequest, NextResponse } from "next/server";
import { getPolicyById } from "@/lib/store";

export async function GET(
    req: NextRequest,
    { params }: { params: Promise<{ id: string }> } // Correct type for Next.js 15+
) {
    const { id } = await params;
    const policy = getPolicyById(id);

    if (!policy) {
        return NextResponse.json({ error: "Policy not found" }, { status: 404 });
    }

    return NextResponse.json(policy);
}
