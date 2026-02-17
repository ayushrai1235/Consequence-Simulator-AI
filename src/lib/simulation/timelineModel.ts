export interface TimelineEvent {
    timeframe: "Immediate" | "Short Term" | "Mid Term" | "Long Term";
    description: string;
}

export function sortEventsByTimeline(events: TimelineEvent[]): TimelineEvent[] {
    const order = { "Immediate": 0, "Short Term": 1, "Mid Term": 2, "Long Term": 3 };
    return events.sort((a, b) => order[a.timeframe] - order[b.timeframe]);
}
