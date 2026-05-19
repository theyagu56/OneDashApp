import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { getDashboard, listDashboards } from "@/lib/db/queries";

export default async function DashboardPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [dashboard, dashboards] = await Promise.all([getDashboard(id), listDashboards()]);

  return <DashboardShell dashboard={dashboard} dashboards={dashboards} />;
}
