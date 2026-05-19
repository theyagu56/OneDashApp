export type SchedulerJob = {
  tileId: string;
  kind: "refresh" | "scheduled" | "agent";
  nextRunAt?: string;
};

export function describeSchedulerJob(job: SchedulerJob) {
  return `${job.kind} job for ${job.tileId}${job.nextRunAt ? ` at ${job.nextRunAt}` : ""}`;
}
