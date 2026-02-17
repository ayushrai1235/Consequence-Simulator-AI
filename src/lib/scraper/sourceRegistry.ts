export interface PolicySource {
    id: string;
    name: string;
    url: string;
    type: "RSS" | "HTML" | "API";
    region: string;
}

export const monitoredSources: PolicySource[] = [
    {
        id: "gov-example-1",
        name: "Example Government Policy Feed",
        url: "https://example.gov/policies/feed",
        type: "RSS",
        region: "National"
    },
    {
        id: "ngo-watch-1",
        name: "NGO Policy Watch",
        url: "https://ngowatch.org/drafts",
        type: "HTML",
        region: "International"
    }
];
