import {
  LayoutDashboard,
  Search,
  FileText,
  Bookmark,
  User,
  Settings,
  LogOut,
  Menu,
  X,
  Bell,
  BriefcaseBusiness,
  ArrowUpRight,
} from "lucide-react";

import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

import API_URL from "../../config/api_url";

function CandidateDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    const getDashboard = async () => {
      const token =
        sessionStorage.getItem("access_token") ||
        localStorage.getItem("access_token");

      try {
        const response = await axios.get(
          `${API_URL}/candidate/dashboard`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setDashboard(response.data);
      } catch (error) {
        console.log(error);

        if (error.response?.status === 401) {
          sessionStorage.removeItem("access_token");
          localStorage.removeItem("access_token");

          navigate("/login");
        }
      } finally {
        setLoading(false);
      }
    };

    getDashboard();
  }, [navigate]);

  const handleLogout = () => {
    sessionStorage.removeItem("access_token");
    localStorage.removeItem("access_token");

    setShowLogoutModal(false);

    navigate("/login");
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        Loading dashboard...
      </div>
    );
  }

  if (!dashboard) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        Unable to load dashboard.
      </div>
    );
  }

  const stats = [
    {
      title: "Applications",
      value: dashboard.stats.applications,
      icon: FileText,
      bg: "bg-blue-50",
      color: "text-blue-600",
    },
    {
      title: "Interviews",
      value: dashboard.stats.interviews,
      icon: BriefcaseBusiness,
      bg: "bg-purple-50",
      color: "text-purple-600",
    },
    {
      title: "Saved Jobs",
      value: dashboard.stats.saved_jobs,
      icon: Bookmark,
      bg: "bg-amber-50",
      color: "text-amber-600",
    },
    {
      title: "Profile Views",
      value: dashboard.stats.profile_views,
      icon: User,
      bg: "bg-emerald-50",
      color: "text-emerald-600",
    },
  ];

  const applications = dashboard.recent_applications;

  const recommendedJobs = dashboard.recommended_jobs;

  const menuItems = [
    {
      icon: LayoutDashboard,
      label: "Dashboard",
      path: "/candidate/dashboard",
      active: true,
    },
    {
      icon: Search,
      label: "Find Jobs",
      path: "/candidate/findjobs",
    },
    {
      icon: FileText,
      label: "My Applications",
      path: "/candidate/applications",
    },
    {
      icon: Bookmark,
      label: "Saved Jobs",
      path: "/candidate/saved-jobs",
    },
    {
      icon: User,
      label: "Profile",
      path: "/candidate/profile",
    },
    {
      icon: Settings,
      label: "Settings",
      path: "/candidate/settings",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50">

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 bg-slate-900/40 z-40 lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 z-50 h-screen w-72 bg-white border-r border-slate-200 transition-transform duration-300
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
        lg:translate-x-0`}
      >

        {/* Logo */}
        <div className="h-20 px-6 flex items-center justify-between border-b border-slate-100">

          <h1 className="text-2xl font-bold text-slate-900">
            HireFlow<span className="text-blue-600">AI</span>
          </h1>

          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden text-slate-500 hover:text-slate-900"
          >
            <X size={24} />
          </button>

        </div>

        {/* Navigation */}
        <nav className="p-4 space-y-1">

          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.label}
                to={item.path}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition
                ${
                  item.active
                    ? "bg-blue-50 text-blue-600"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                <Icon size={20} />

                {item.label}
              </Link>
            );
          })}

        </nav>

        {/* Candidate Info + Logout */}
        <div className="absolute bottom-0 left-0 w-full border-t border-slate-200">

          {/* Candidate Profile */}
          <button
            onClick={() => {
              navigate("/candidate/profile");
              setSidebarOpen(false);
            }}
            className="flex w-full items-center gap-3 px-5 py-5 text-left transition hover:bg-slate-50"
          >

            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 font-semibold text-white">

              {dashboard.user.name.charAt(0).toUpperCase()}

            </div>

            <div className="min-w-0">

              <p className="text-sm font-semibold text-slate-900 truncate">
                {dashboard.user.name}
              </p>

              <p className="text-xs text-slate-500 truncate">
                {dashboard.user.role}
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

        {/* Topbar */}
        <header className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-4 sm:px-6 lg:px-8">

          <button
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden text-slate-600"
          >
            <Menu size={25} />
          </button>

          <div className="hidden lg:block">

            <p className="text-sm text-slate-500">
              Candidate Dashboard
            </p>

            <h2 className="text-lg font-semibold text-slate-900">
              Dashboard
            </h2>

          </div>

          {/* Notifications */}
          <div className="relative">

            <button
              onClick={() =>
                setShowNotifications(!showNotifications)
              }
              className="relative rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-blue-600"
            >

              <Bell size={21} />

              <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-red-500" />

            </button>

            {showNotifications && (

              <div className="absolute right-0 top-12 z-50 w-80 rounded-xl border border-slate-200 bg-white shadow-xl">

                <div className="flex items-center justify-between border-b border-slate-100 px-4 py-4">

                  <h3 className="font-semibold text-slate-900">
                    Notifications
                  </h3>

                  <button
                    onClick={() => setShowNotifications(false)}
                    className="text-slate-400 transition hover:text-slate-600"
                  >
                    <X size={18} />
                  </button>

                </div>

                <div className="max-h-96 overflow-y-auto">

                  <div className="border-b border-slate-100 px-4 py-4 hover:bg-slate-50">

                    <p className="text-sm font-medium text-slate-800">
                      Application submitted successfully
                    </p>

                    <p className="mt-1 text-xs text-slate-500">
                      Your application was submitted successfully.
                    </p>

                  </div>

                  <div className="border-b border-slate-100 px-4 py-4 hover:bg-slate-50">

                    <p className="text-sm font-medium text-slate-800">
                      Application status updated
                    </p>

                    <p className="mt-1 text-xs text-slate-500">
                      Your application status has been updated.
                    </p>

                  </div>

                  <div className="px-4 py-4 hover:bg-slate-50">

                    <p className="text-sm font-medium text-slate-800">
                      New jobs matching your profile
                    </p>

                    <p className="mt-1 text-xs text-slate-500">
                      We found new opportunities based on your profile.
                    </p>

                  </div>

                </div>

              </div>

            )}

          </div>

        </header>

        {/* Dashboard Content */}
        <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">

          {/* Welcome */}
          <div className="mb-8">

            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
              Welcome back, {dashboard.user.name} 👋
            </h1>

            <p className="mt-2 text-slate-600">
              Here’s an overview of your job search activity.
            </p>

          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">

            {stats.map((stat) => {
              const Icon = stat.icon;

              return (
                <div
                  key={stat.title}
                  className="bg-white border border-slate-200 rounded-xl p-5"
                >

                  <div className="flex items-center justify-between">

                    <div>

                      <p className="text-sm text-slate-500">
                        {stat.title}
                      </p>

                      <h3 className="mt-2 text-3xl font-bold text-slate-900">
                        {stat.value}
                      </h3>

                    </div>

                    <div
                      className={`w-12 h-12 rounded-xl ${stat.bg} flex items-center justify-center`}
                    >

                      <Icon
                        size={23}
                        className={stat.color}
                      />

                    </div>

                  </div>

                </div>
              );
            })}

          </div>

          {/* Main Grid */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mt-8">

            {/* Recent Applications */}
            <section className="xl:col-span-2 bg-white border border-slate-200 rounded-xl">

              <div className="p-5 sm:p-6 border-b border-slate-100 flex items-center justify-between">

                <div>

                  <h2 className="font-semibold text-slate-900 text-lg">
                    Recent Applications
                  </h2>

                  <p className="text-sm text-slate-500 mt-1">
                    Track the status of your latest applications.
                  </p>

                </div>

                <button
                  onClick={() => navigate("/candidate/applications")}
                  className="text-sm font-medium text-blue-600 hover:text-blue-700"
                >
                  View all
                </button>

              </div>

              <div className="divide-y divide-slate-100">

                {applications.length === 0 ? (

                  <div className="p-6 text-center text-sm text-slate-500">
                    No applications yet.
                  </div>

                ) : (

                  applications.map((application) => (

                    <div
                      key={application.id}
                      className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >

                      <div className="flex items-center gap-4">

                        <div className="w-11 h-11 rounded-lg bg-slate-100 flex items-center justify-center">

                          <BriefcaseBusiness
                            size={20}
                            className="text-slate-500"
                          />

                        </div>

                        <div>

                          <h3 className="font-medium text-slate-900">
                            {application.role}
                          </h3>

                          <p className="text-sm text-slate-500 mt-1">
                            {application.company} · {application.date}
                          </p>

                        </div>

                      </div>

                      <span className="w-fit px-3 py-1.5 rounded-full text-xs font-medium bg-blue-50 text-blue-600">
                        {application.status}
                      </span>

                    </div>

                  ))

                )}

              </div>

            </section>

            {/* Profile Completion */}
            <section className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6">

              <div className="flex items-center gap-3">

                <div className="w-11 h-11 rounded-xl bg-blue-50 flex items-center justify-center">

                  <User
                    size={21}
                    className="text-blue-600"
                  />

                </div>

                <div>

                  <h2 className="font-semibold text-slate-900">
                    Complete your profile
                  </h2>

                  <p className="text-sm text-slate-500">
                    Increase your chances of getting hired.
                  </p>

                </div>

              </div>

              <div className="mt-8">

                <div className="flex items-center justify-between text-sm">

                  <span className="text-slate-600">
                    Profile completion
                  </span>

                  <span className="font-semibold text-slate-900">
                    {dashboard.profile_completion}%
                  </span>

                </div>

                <div className="mt-3 h-2 bg-slate-100 rounded-full overflow-hidden">

                  <div
                    className="h-full bg-blue-600 rounded-full transition-all duration-500"
                    style={{
                      width: `${dashboard.profile_completion}%`,
                    }}
                  />

                </div>

              </div>

              <button
                onClick={() => navigate("/candidate/profile")}
                className="mt-8 w-full py-3 rounded-lg border border-slate-300 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition"
              >
                Complete Profile
              </button>

            </section>

          </div>

          {/* Recommended Jobs */}
          <section className="mt-8">

            <div className="flex items-center justify-between mb-5">

              <div>

                <h2 className="text-xl font-semibold text-slate-900">
                  Recommended for you
                </h2>

                <p className="text-sm text-slate-500 mt-1">
                  Jobs that match your profile and skills.
                </p>

              </div>

              <button
                onClick={() => navigate("/candidate/findjobs")}
                className="hidden sm:flex items-center gap-1 text-sm font-medium text-blue-600 hover:text-blue-700"
              >

                Explore jobs

                <ArrowUpRight size={16} />

              </button>

            </div>

            {recommendedJobs.length === 0 ? (

              <div className="bg-white border border-slate-200 rounded-xl p-8 text-center text-sm text-slate-500">
                No recommended jobs available right now.
              </div>

            ) : (

              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">

                {recommendedJobs.map((job) => (

                  <div
                    key={job.id}
                    className="bg-white border border-slate-200 rounded-xl p-5 hover:border-blue-200 hover:shadow-sm transition"
                  >

                    <div className="flex items-start justify-between">

                      <div className="w-11 h-11 bg-blue-50 rounded-lg flex items-center justify-center">

                        <BriefcaseBusiness
                          size={20}
                          className="text-blue-600"
                        />

                      </div>

                      <button className="text-slate-400 hover:text-blue-600">

                        <Bookmark size={20} />

                      </button>

                    </div>

                    <h3 className="mt-5 font-semibold text-slate-900">
                      {job.role}
                    </h3>

                    <p className="text-sm text-slate-500 mt-1">
                      {job.company}
                    </p>

                    <div className="flex items-center gap-2 mt-5 text-xs text-slate-500">

                      <span className="px-2.5 py-1 bg-slate-100 rounded-md">
                        {job.location}
                      </span>

                      <span className="px-2.5 py-1 bg-slate-100 rounded-md">
                        {job.type}
                      </span>

                    </div>

                    <button
                      onClick={() =>
                        navigate(`/candidate/jobs/${job.id}`)
                      }
                      className="mt-6 w-full py-2.5 rounded-lg bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition"
                    >
                      View Job
                    </button>

                  </div>

                ))}

              </div>

            )}

          </section>

        </div>

        {/* Logout Modal */}
        {showLogoutModal && (

          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">

            <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">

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
                  onClick={handleLogout}
                  className="rounded-lg bg-red-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700"
                >
                  Yes, Log Out
                </button>

              </div>

            </div>

          </div>

        )}

      </main>

    </div>
  );
}

export default CandidateDashboard;