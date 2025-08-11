import type { Session } from "next-auth";
import type { ReactElement } from "react";

import ResidentDashboard from "@/modules/dashboard/components/ResidentDashboard";
import TechnicianDashboard from "@/modules/dashboard/components/TechnicianDashboard";
import AdminDashboard from "@/modules/dashboard/components/AdminDashboard";
import Landing from "@/modules/dashboard/components/Landing";

export async function getDashboardComponent(
  session: Session | null
): Promise<ReactElement> {
  if (!session) return <Landing />;

  switch (session.user.role) {
    case "RESIDENT":
      return <ResidentDashboard villageId={session.user.villageId} />;
    case "TECHNICIAN":
      return <TechnicianDashboard villageId={session.user.villageId} />;
    case "ADMIN":
      return <AdminDashboard villageId={session.user.villageId} />;
    default:
      return <Landing />;
  }
}
