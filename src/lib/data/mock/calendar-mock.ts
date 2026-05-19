export function getMockCalendarEvents(count = 5) {
  return Array.from({ length: count }, (_, index) => ({
    id: `event-${index + 1}`,
    title: ["Standup", "Design review", "1:1", "Planning", "Focus block"][index % 5],
    time: `${9 + index}:00 AM`,
  }));
}
