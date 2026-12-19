import CandidateDashboard from "../pages/candidate/CandidateDashboard";
import FindJobs from "../pages/candidate/FindJobs";
import JobDetails from "../pages/candidate/JobDetails";
import ApplyJob from "../pages/candidate/ApplyJob";
import MyApplications from "../pages/candidate/MyApplication";
import SavedJobs from "../pages/candidate/SavedJobs";
import CandidateProfile from "../pages/candidate/CandidateProfile/CandidateProfile";
import CandidateSettings from "../pages/candidate/CandidateSettings";
import ProtectedRoute from "../pages/public/ProtectedRoute";

const CandidateRoutes = [
  {
    path: "/candidate/dashboard",
    element: (
      <ProtectedRoute allowedRole="candidate">
        <CandidateDashboard />
      </ProtectedRoute>
    ),
  },
  {
    path: "/candidate/findjobs",
    element: (
      <ProtectedRoute allowedRole="candidate">
        <FindJobs />
      </ProtectedRoute>
    ),
  },
  {
    path: "/candidate/jobs/:id",
    element: (
      <ProtectedRoute allowedRole="candidate">
        <JobDetails />
      </ProtectedRoute>
    ),
  },
  {
    path: "/candidate/jobs/:id/apply",
    element: (
      <ProtectedRoute allowedRole="candidate">
        <ApplyJob />
      </ProtectedRoute>
    ),
  },
  {
    path: "/candidate/applications",
    element: (
      <ProtectedRoute allowedRole="candidate">
        <MyApplications />
      </ProtectedRoute>
    ),
  },
  {
    path: "/candidate/saved-jobs",
    element: (
      <ProtectedRoute allowedRole="candidate">
        <SavedJobs />
      </ProtectedRoute>
    ),
  },
  {
    path: "/candidate/profile",
    element: (
      <ProtectedRoute allowedRole="candidate">
        <CandidateProfile />
      </ProtectedRoute>
    ),
  },
  {
    path: "/candidate/settings",
    element: (
      <ProtectedRoute allowedRole="candidate">
        <CandidateSettings />
      </ProtectedRoute>
    ),
  },
];

export default CandidateRoutes;