import { Policy, SimulationResult } from "./types";

export const MOCK_POLICIES: Policy[] = [
    {
        id: "pol_001",
        title: "Urban AI Traffic Optimization Act 2026",
        summary: "A proposal to mandate the installation of autonomous AI-driven traffic control systems in all metropolitan areas with populations exceeding 500,000. The system will prioritize emergency vehicles and public transit but requires extensive camera surveillance integration.",
        source: "Dept. of Transportation Drafts",
        datePublished: "2026-01-28",
        status: "Draft",
        contentRaw: "...",
        url: "https://transport.gov/drafts/ai-traffic-2026",
        category: "Technology"
    },
    {
        id: "pol_002",
        title: "Gig Economy Worker Classification Standard",
        summary: "Reclassifies all app-based delivery and ride-share drivers as full-time employees if they work more than 25 hours per week, mandating healthcare benefits and paid leave.",
        source: "Labor Rights Commission",
        datePublished: "2026-01-29",
        status: "Under Review",
        contentRaw: "...",
        category: "Economy"
    },
    {
        id: "pol_003",
        title: "Biodiversity Net Gain Requirement for New Housing",
        summary: "Requires all new housing developments to demonstrate a 20% net gain in local biodiversity through green roofs, wildlife corridors, and native planting schemes.",
        source: "Environmental Protection Agency",
        datePublished: "2026-01-30",
        status: "Draft",
        contentRaw: "...",
        category: "Environment"
    }
];

export const MOCK_SIMULATIONS: Record<string, SimulationResult> = {
    "pol_001": {
        policyId: "pol_001",
        summary: "Implementation of city-wide AI traffic control to optimize flow and prioritize transit.",
        riskScore: 78,
        riskLevel: "High",
        directEffects: [
            { description: "Traffic congestion reduced by estimated 30%.", impactType: "Positive", domain: "Economic" },
            { description: "Emergency response times improved by 15%.", impactType: "Positive", domain: "Social" },
            { description: "Immediate installation cost of $4.5B.", impactType: "Negative", domain: "Economic" }
        ],
        secondOrderEffects: [
            { description: "Increased surveillance data collection raises privacy concerns.", impactType: "Negative", domain: "Ethical" },
            { description: "Displacement of traditional traffic enforcement officers.", impactType: "Negative", domain: "Social" },
            { description: "Rise in 'algorithmic route gaming' by navigation apps.", impactType: "Neutral", domain: "Technology" as any }
        ],
        longTermEffects: [
            { description: "Cybersecurity vulnerability: Potential for city-wide gridlock attacks.", impactType: "Negative", domain: "Social" },
            { description: "Urban sprawl encouraged due to faster commute times.", impactType: "Neutral", domain: "Environmental" },
            { description: "Normalization of ubiquitous state surveillance.", impactType: "Negative", domain: "Ethical" }
        ],
        stakeholders: [
            { group: "Commuters", impact: "Reduced travel time and fuel costs.", sentiment: "Positive" },
            { group: "Privacy Advocates", impact: "Loss of anonymity in public spaces.", sentiment: "Negative" },
            { group: "City Council", impact: "High initial budget outlay but long-term efficiency.", sentiment: "Mixed" }
        ],
        timeline: [
            { timeframe: "Month 1-3", description: "Hardware installation and camera calibration causes temporary lane closures.", impactLevel: "Low" },
            { timeframe: "Month 6", description: "System goes live. Initial confusion followed by rapid flow improvement.", impactLevel: "Medium" },
            { timeframe: "Year 1", description: "Data breach attempt detected. Public debate on data retention policies.", impactLevel: "High" },
            { timeframe: "Year 3", description: "Full integration with autonomous vehicle networks.", impactLevel: "Medium" }
        ]
    }
};
