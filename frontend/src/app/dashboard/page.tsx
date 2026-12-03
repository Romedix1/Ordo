import { AuthGuard } from "@/app/_components/auth";
import { DashboardContent } from "@/app/dashboard/_components/dashboard-content";

export default function DashboardPage() {
  return (
    <AuthGuard when="unauthenticated" to="/">
      <DashboardContent />
    </AuthGuard>
  );
}
