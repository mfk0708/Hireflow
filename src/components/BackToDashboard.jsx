import { useLocation, useNavigate } from "react-router-dom";
import { LayoutDashboard } from "lucide-react";

function BackToDashboard() {
  const navigate = useNavigate();
  const location = useLocation();

  const isCandidate = location.pathname.startsWith("/candidate");

  const dashboardPath = isCandidate
    ? "/candidate/dashboard"
    : "/recruiter/dashboard";

  const dashboardName = isCandidate
    ? "Candidate Dashboard"
    : "Recruiter Dashboard";

  return (
    <button
      onClick={() => navigate(dashboardPath)}
      className="flex items-center gap-2 text-sm font-medium text-slate-600 transition hover:text-blue-600"
    >
      <LayoutDashboard size={18} />
      {dashboardName}
    </button>
  );
}

export default BackToDashboard;