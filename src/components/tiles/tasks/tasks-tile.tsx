import { CheckSquare } from "lucide-react";
import { getMockTasks } from "@/lib/data/mock/tasks-mock";

export function TasksTile() {
  const tasks = getMockTasks();
  const completed = tasks.filter((task) => task.done).length;
  return (
    <div className="flex h-full flex-col rounded-[26px] border border-white/10 bg-white/4 p-5">
      <div className="mb-4 flex items-center gap-3">
        <CheckSquare className="size-5 text-accent" />
        <div>
          <h3 className="text-xl font-semibold">Tasks</h3>
          <p className="text-sm text-white/60">
            {completed}/{tasks.length} complete
          </p>
        </div>
      </div>
      <div className="space-y-3">
        {tasks.map((task) => (
          <div key={task.id} className="flex items-center gap-3 rounded-2xl border border-white/8 bg-white/4 px-3 py-2">
            <div className={`size-2.5 rounded-full ${task.done ? "bg-success" : "bg-white/25"}`} />
            <p className={task.done ? "text-white/60 line-through" : ""}>{task.title}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
