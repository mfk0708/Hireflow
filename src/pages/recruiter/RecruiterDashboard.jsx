import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API_URL from "../../config/api_url";
import axios from "axios";
import {
  LayoutDashboard,
  BriefcaseBusiness,
  Users,
  Building2,
  Settings,
  Menu,
  X,
  Bell,
  Plus,
  FileText,
  Eye,
  ArrowUpRight,
  LogOut,
  Search
} from "lucide-react";

function RecruiterDashboard() {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [dashboardData, setDashboardData] = useState(null);
const [loading, setLoading] = useState(true);
const [error, setError] = useState("");
useEffect(() => {
  const fetchRecruiterDashboard = async () => {
    try {
      setLoading(true);
      setError("");

      const token =
        localStorage.getItem("access_token") ||
        sessionStorage.getItem("access_token");

      console.log("Token:", token);

      if (!token) {
        throw new Error("Authentication token not found");
      }

      const response = await axios.get(
        `${API_URL}/recruiter/dashboard`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      // Axios already parses JSON.
      // Do not use response.ok or await response.data.
      setDashboardData(response.data);
    } catch (error) {
      console.error("Dashboard error:", error);

      setError(
        error.response?.data?.detail ||
        error.message ||
        "Failed to load dashboard"
      );
    } finally {
      setLoading(false);
    }
  };

  fetchRecruiterDashboard();
}, []);

  const menuItems = [
    {
      icon: LayoutDashboard,
      label: "Dashboard",
      path: "/recruiter/dashboard",
      active: true,
    },
    {
      icon: BriefcaseBusiness,
      label: "My Jobs",
      path: "/recruiter/jobs",
    },
    {
      icon: Users,
      label: "Applicants",
      path: "/recruiter/applicants",
    },
    {
  icon: Search,
  label: "Search Candidates",
  path: "/recruiter/candidates",
},{
  icon: Users,
  label: "Shortlisted Candidates",
  path: "/recruiter/shortlisted-candidates",},
    {
      icon: Building2,
      label: "Company Profile",
      path: "/recruiter/company-profile",
    },
    {
      icon: Settings,
      label: "Settings",
      path:'/recruiter/recruiter-settings'
    },
  ];

const recentJobs = dashboardData?.recent_jobs || [];
const recentApplicants = dashboardData?.recent_applicants || [];

const stats = dashboardData?.stats || {
  active_jobs: 0,
  total_applicants: 0,
  new_applications: 0,
  profile_views: 0,
};

  return (
    <div className="min-h-screen bg-slate-50">

      {/* Mobile Header */}
      <header className="lg:hidden h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4">

        <button
          onClick={() => setSidebarOpen(true)}
          className="p-2 text-slate-700"
        >
          <Menu size={24} />
        </button>

        <h1 className="text-xl font-bold text-slate-900">
          HireFlow<span className="text-blue-600">AI</span>
        </h1>

        <button className="p-2 text-slate-600">
          <Bell size={21} />
        </button>

      </header>

      {/* Sidebar Overlay */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 bg-slate-900/40 z-40 lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 z-50 h-full w-72 bg-white border-r border-slate-200 transition-transform duration-300 lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >

        <div className="h-20 px-6 flex items-center justify-between border-b border-slate-200">

          <h1 className="text-2xl font-bold text-slate-900">
            HireFlow<span className="text-blue-600">AI</span>
          </h1>

          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-2 text-slate-500"
          >
            <X size={22} />
          </button>

        </div>

        <div className="p-4">

          <nav className="space-y-2">

            {menuItems.map((item) => {
              const Icon = item.icon;

              return (
                <button
                  key={item.label}
                  onClick={() => {
                    if (item.path) {
                      navigate(item.path);
                      setSidebarOpen(false);
                    }
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition ${
                    item.active
                      ? "bg-blue-50 text-blue-600"
                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                  }`}
                >
                  <Icon size={20} />
                  {item.label}
                </button>
              );
            })}

          </nav>

        </div>

       {/* Recruiter Info + Logout */}
<div className="absolute bottom-0 left-0 w-full border-t border-slate-200">

  {/* Recruiter Profile */}
  <button
    onClick={() => {
      navigate("/recruiter/company-profile");
      setSidebarOpen(false);
    }}
    className="flex w-full items-center gap-3 px-5 py-5 text-left transition hover:bg-slate-50"
  >
    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 font-semibold text-white">
      TC
    </div>

    <div className="min-w-0">
      <p className="text-sm font-semibold text-slate-900 truncate">
        Tech Company
      </p>

      <p className="text-xs text-slate-500 truncate">
        Recruiter Account
      </p>
    </div>
  </button>

  {/* Logout */}
  <button
    onClick={() => {
      setShowLogoutModal(true);
      setSidebarOpen(false);
    }}
    className="flex w-full items-center gap-3 border-t border-slate-200 px-5 py-5 text-left text-red-600 transition hover:bg-red-50"
  >
    <LogOut size={20} />

    <span className="font-medium">
      Logout
    </span>
  </button>

</div>

      </aside>

      {/* Main Content */}
      <main className="lg:ml-72">

        {/* Desktop Header */}
        <header className="hidden lg:flex h-20 bg-white border-b border-slate-200 items-center justify-between px-8">

          <div>
            <h1 className="text-xl font-bold text-slate-900">
              Recruiter Dashboard
            </h1>

            <p className="text-sm text-slate-500 mt-1">
              Manage your jobs and find the right candidates.
            </p>
          </div>

          <div className="flex items-center gap-4">

            <button className="p-2.5 rounded-lg hover:bg-slate-100 text-slate-600">
              <Bell size={21} />
            </button>

            <button
              onClick={() => navigate("/recruiter/post-job")}
              className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2.5 rounded-lg text-sm font-semibold hover:bg-blue-700 transition"
            >
              <Plus size={18} />
              Post a Job
            </button>

          </div>

        </header>

        <div className="p-4 sm:p-6 lg:p-8">

          {/* Mobile Heading */}
          <div className="lg:hidden mb-6">

            <h1 className="text-2xl font-bold text-slate-900">
              Recruiter Dashboard
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Manage your jobs and candidates.
            </p>

          </div>

          {/* Stats */}
          <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">

            <div className="bg-white border border-slate-200 rounded-xl p-5">
              <div className="flex items-center justify-between">

                <div>
                  <p className="text-sm text-slate-500">
                    Active Jobs
                  </p>

                  <h2 className="mt-2 text-3xl font-bold text-slate-900">
                    {stats.active_jobs}
                  </h2>
                </div>

                <div className="w-11 h-11 bg-blue-50 rounded-xl flex items-center justify-center">
                  <BriefcaseBusiness
                    size={22}
                    className="text-blue-600"
                  />
                </div>

              </div>

              <p className="mt-4 text-sm text-green-600">
                +3 this month
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-5">
              <div className="flex items-center justify-between">

                <div>
                  <p className="text-sm text-slate-500">
                    Total Applicants
                  </p>

                  <h2 className="mt-2 text-3xl font-bold text-slate-900">
                    {stats.total_applicants}
                  </h2>
                </div>

                <div className="w-11 h-11 bg-blue-50 rounded-xl flex items-center justify-center">
                  <Users
                    size={22}
                    className="text-blue-600"
                  />
                </div>

              </div>

              <p className="mt-4 text-sm text-green-600">
                +24 this week
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-5">
              <div className="flex items-center justify-between">

                <div>
                  <p className="text-sm text-slate-500">
                    New Applications
                  </p>

                  <h2 className="mt-2 text-3xl font-bold text-slate-900">
                    {stats.new_applications}
                  </h2>
                </div>

                <div className="w-11 h-11 bg-blue-50 rounded-xl flex items-center justify-center">
                  <FileText
                    size={22}
                    className="text-blue-600"
                  />
                </div>

              </div>

              <p className="mt-4 text-sm text-slate-500">
                Awaiting review
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-5">
              <div className="flex items-center justify-between">

                <div>
                  <p className="text-sm text-slate-500">
                    Profile Views
                  </p>

                  <h2 className="mt-2 text-3xl font-bold text-slate-900">
                    {stats.profile_views}
                  </h2>
                </div>

                <div className="w-11 h-11 bg-blue-50 rounded-xl flex items-center justify-center">
                  <Eye
                    size={22}
                    className="text-blue-600"
                  />
                </div>

              </div>

              <p className="mt-4 text-sm text-green-600">
                +12% this month
              </p>
            </div>

          </section>

          {/* Main Grid */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mt-8">

            {/* Recent Jobs */}
            <section className="xl:col-span-2 bg-white border border-slate-200 rounded-xl p-5 sm:p-6">

              <div className="flex items-center justify-between">

                <div>
                  <h2 className="text-lg font-semibold text-slate-900">
                    Recent Job Posts
                  </h2>

                  <p className="text-sm text-slate-500 mt-1">
                    Overview of your latest job listings.
                  </p>
                </div>

                <button
                  onClick={() => navigate("/recruiter/jobs")}
                  className="text-sm font-semibold text-blue-600 hover:text-blue-700"
                >
                  View all
                </button>

              </div>

              <div className="mt-6 space-y-4">

                {recentJobs.map((job) => (
                  <div
                    key={job.id}
                    className="border border-slate-200 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
                  >

                    <div>

                      <div className="flex items-center gap-3">

                        <h3 className="font-semibold text-slate-900">
                          {job.title}
                        </h3>

                        <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-green-50 text-green-700">
                          {job.status}
                        </span>

                      </div>

                      <p className="mt-2 text-sm text-slate-500">
                        {job.location}
                      </p>

                    </div>

                    <div className="flex items-center gap-4">

                      <span className="text-sm text-slate-600">
                        {job.applicants} applicants
                      </span>

                      <button
                        onClick={() =>
                          navigate(`/recruiter/jobs/${job.id}`)
                        }
                        className="text-blue-600 hover:text-blue-700"
                      >
                        <ArrowUpRight size={20} />
                      </button>

                    </div>

                  </div>
                ))}

              </div>

            </section>

            {/* Quick Actions */}
            <section className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6">

              <h2 className="text-lg font-semibold text-slate-900">
                Quick Actions
              </h2>

              <p className="text-sm text-slate-500 mt-1">
                Manage your recruitment faster.
              </p>

              <div className="mt-6 space-y-3">

                <button
                  onClick={() => navigate("/recruiter/post-job")}
                  className="w-full flex items-center gap-3 p-4 border border-slate-200 rounded-xl text-left hover:border-blue-300 hover:bg-blue-50/40 transition"
                >
                  <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center">
                    <Plus size={20} className="text-blue-600" />
                  </div>

                  <div>
                    <p className="font-medium text-slate-900">
                      Post a New Job
                    </p>

                    <p className="text-xs text-slate-500 mt-1">
                      Create a new job listing
                    </p>
                  </div>
                </button>

                <button
                  onClick={() => navigate("/recruiter/applicants")}
                  className="w-full flex items-center gap-3 p-4 border border-slate-200 rounded-xl text-left hover:border-blue-300 hover:bg-blue-50/40 transition"
                >
                  <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center">
                    <Users size={20} className="text-blue-600" />
                  </div>

                  <div>
                    <p className="font-medium text-slate-900">
                      Review Applicants
                    </p>

                    <p className="text-xs text-slate-500 mt-1">
                      Review new candidate applications
                    </p>
                  </div>
                </button>

                <button
                  onClick={() =>
                    navigate("/recruiter/company-profile")
                  }
                  className="w-full flex items-center gap-3 p-4 border border-slate-200 rounded-xl text-left hover:border-blue-300 hover:bg-blue-50/40 transition"
                >
                  <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center">
                    <Building2 size={20} className="text-blue-600" />
                  </div>

                  <div>
                    <p className="font-medium text-slate-900">
                      Company Profile
                    </p>

                    <p className="text-xs text-slate-500 mt-1">
                      Update your company information
                    </p>
                  </div>
                </button>

              </div>

            </section>

          </div>

          {/* Recent Applicants */}
          <section className="mt-8 bg-white border border-slate-200 rounded-xl p-5 sm:p-6">

            <div className="flex items-center justify-between">

              <div>
                <h2 className="text-lg font-semibold text-slate-900">
                  Recent Applicants
                </h2>

                <p className="text-sm text-slate-500 mt-1">
                  Candidates who recently applied to your jobs.
                </p>
              </div>

              <button
                onClick={() => navigate("/recruiter/applicants")}
                className="text-sm font-semibold text-blue-600 hover:text-blue-700"
              >
                View all
              </button>

            </div>

            <div className="mt-6 divide-y divide-slate-100">

              {recentApplicants.map((applicant) => (
                <div
                  key={applicant.id}
                  className="py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
                >

                  <div className="flex items-center gap-3">

                    <div className="w-11 h-11 rounded-full bg-slate-100 flex items-center justify-center font-semibold text-slate-600">
                      {applicant.name
                        .split(" ")
                        .map((name) => name[0])
                        .join("")}
                    </div>

                    <div>
                      <h3 className="font-medium text-slate-900">
                        {applicant.name}
                      </h3>

                      <p className="text-sm text-slate-500">
                        {applicant.role}
                      </p>
                    </div>

                  </div>

                  <div className="sm:text-right">

                    <p className="text-xs text-slate-500">
                      Applied for
                    </p>

                    <p className="text-sm font-medium text-slate-700 mt-1">
                      {applicant.appliedFor}
                    </p>

                  </div>

                </div>
              ))}

            </div>

          </section>

        </div>

      </main>
      {showLogoutModal && (
  <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/40 px-4">

    <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">

      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-slate-900">
          Log out?
        </h2>

        <button
          onClick={() => setShowLogoutModal(false)}
          className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
        >
          <X size={20} />
        </button>
      </div>

      <p className="mt-3 text-sm leading-6 text-slate-500">
        Are you sure you want to log out of your HireFlow account?
      </p>

      <div className="mt-6 flex justify-end gap-3">

        <button
          onClick={() => setShowLogoutModal(false)}
          className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
        >
          Cancel
        </button>

        <button
          onClick={() => {
            setShowLogoutModal(false);
            navigate("/login");
          }}
          className="rounded-lg bg-red-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700"
        >
          Yes, Log Out
        </button>

      </div>

    </div>

  </div>
)}

    </div>
  );
}

export default RecruiterDashboard;