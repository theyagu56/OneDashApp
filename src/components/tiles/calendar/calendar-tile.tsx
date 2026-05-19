import { CalendarDays } from "lucide-react";
import { getMockCalendarEvents } from "@/lib/data/mock/calendar-mock";

export function CalendarTile() {
  const events = getMockCalendarEvents(5);
  return (
    <div className="flex h-full flex-col rounded-[26px] border border-white/10 bg-white/4 p-5">
      <div className="mb-4 flex items-center gap-3">
        <CalendarDays className="size-5 text-accent" />
        <div>
          <h3 className="text-xl font-semibold">Calendar</h3>
          <p className="text-sm text-white/60">Next 5 events</p>
        </div>
      </div>
      <div className="space-y-3">
        {events.map((event) => (
          <div key={event.id} className="rounded-2xl border border-white/8 bg-white/4 px-3 py-2">
            <p className="font-medium">{event.title}</p>
            <p className="text-sm text-white/55">{event.time}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
