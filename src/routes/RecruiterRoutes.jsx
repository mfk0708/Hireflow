import RecruiterDashboard from "../pages/recruiter/RecruiterDashboard";
import SearchCandidates from "../pages/recruiter/SearchCandidates";
import CandidateProfileView from "../pages/recruiter/CandidateProfileView";
import ShortlistedCandidates from "../pages/recruiter/ShortlistedCandidates";
import MyJobs from "../pages/recruiter/MyJobs";
import PostJob from "../pages/recruiter/PostJob";
import RecruiterJobDetails from "../pages/recruiter/RecruiterJobDetails";
import EditJob from "../pages/recruiter/EditJob";
import JobApplicants from "../pages/recruiter/JobApplication";
import Applicants from "../pages/recruiter/Applicants";
import CompanyProfile from "../pages/recruiter/CompanyProfile";
import RecruiterSettings from "../pages/recruiter/RecruiterSettings";

import ProtectedRoute from "../pages/public/ProtectedRoute";

const RecruiterRoutes = [
  {
    path: "/recruiter/dashboard",
    element: (
      <ProtectedRoute allowedRole="recruiter">
        <RecruiterDashboard />
      </ProtectedRoute>
    )
  },
  {
    path: "/recruiter/candidates",
    element: (
      <ProtectedRoute allowedRole="recruiter">
        <SearchCandidates />
      </ProtectedRoute>
    )
  },
  {
    path: "/recruiter/candidates/:id",
    element: (
      <ProtectedRoute allowedRole="recruiter">
        <CandidateProfileView />
      </ProtectedRoute>
    )
  },
  {
    path: "/recruiter/shortlisted-candidates",
    element: (
      <ProtectedRoute allowedRole="recruiter">
        <ShortlistedCandidates />
      </ProtectedRoute>
    )
  },
  {
    path: "/recruiter/jobs",
    element: (
      <ProtectedRoute allowedRole="recruiter">
        <MyJobs />
      </ProtectedRoute>
    )
  },
  {
    path: "/recruiter/post-job",
    element: (
      <ProtectedRoute allowedRole="recruiter">
        <PostJob />
      </ProtectedRoute>
    )
  },
  {
    path: "/recruiter/jobs/:id",
    element: (
      <ProtectedRoute allowedRole="recruiter">
        <RecruiterJobDetails />
      </ProtectedRoute>
    )
  },
  {
    path: "/recruiter/jobs/:id/edit",
    element: (
      <ProtectedRoute allowedRole="recruiter">
        <EditJob />
      </ProtectedRoute>
    )
  },
  {
    path: "/recruiter/jobs/:id/applicants",
    element: (
      <ProtectedRoute allowedRole="recruiter">
        <JobApplicants />
      </ProtectedRoute>
    )
  },
  {
    path: "/recruiter/applicants",
    element: (
      <ProtectedRoute allowedRole="recruiter">
        <Applicants />
      </ProtectedRoute>
    )
  },
  {
    path: "/recruiter/company-profile",
    element: (
      <ProtectedRoute allowedRole="recruiter">
        <CompanyProfile />
      </ProtectedRoute>
    )
  },
  {
    path: "/recruiter/recruiter-settings",
    element: (
      <ProtectedRoute allowedRole="recruiter">
        <RecruiterSettings />
      </ProtectedRoute>
    )
  }
];

export default RecruiterRoutes;