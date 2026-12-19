import {
  ArrowLeft,
  BriefcaseBusiness,
  Building2,
  MapPin,
  CalendarDays,
  ChevronRight,
  Search,
} from "lucide-react";
import axios from "axios";

import { useState,useEffect } from "react";
import { Link } from "react-router-dom";
import BackToDashboard from "../../components/BackToDashboard";
import API_URL from "../../config/api_url";

function MyApplications() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [applications,setApplications]=useState([])
  const [loading,setLoading]=useState(true)
  const [error,setError]=useState('')

  const token = localStorage.getItem('access_token') || sessionStorage.getItem("access_token")

  const getApplication=async ()=>{
    try{
      setLoading(true)
      setError('')
      const response= await axios.get(`${API_URL}/applications`,{
        headers:{
        Authorization:  `Bearer ${token}`
        }
      })
      setApplications(response.data)
    }
    catch (error){
      setError('Something went wrong')
    }
    finally{
      setLoading(false)
    }
  }

  useEffect(()=>{
    getApplication()
  },[])

const filters = [
  { label: "All", value: "All" },
  { label: "Applied", value: "pending" },
  { label: "Under Review", value: "interview" },
  { label: "Shortlisted", value: "shortlisted" },
  { label: "Rejected", value: "rejected" },
  { label: "Hired", value: "hired" },
];

const filteredApplications =
  activeFilter === "All"
    ? applications
    : applications.filter(
        (application) =>
          application.status === activeFilter
      );

  const getStatusStyle = (status) => {
    switch (status) {
      case "Applied":
        return "bg-blue-50 text-blue-700 border-blue-100";

      case "Under Review":
        return "bg-amber-50 text-amber-700 border-amber-100";

      case "Shortlisted":
        return "bg-purple-50 text-purple-700 border-purple-100";

      case "Rejected":
        return "bg-red-50 text-red-700 border-red-100";

      case "Hired":
        return "bg-emerald-50 text-emerald-700 border-emerald-100";

      default:
        return "bg-slate-50 text-slate-700 border-slate-200";
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <BackToDashboard/>

      {/* Header */}
      <header className="bg-white border-b border-slate-200">

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">

          <Link
            to="/candidate/dashboard"
            className="flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-blue-600 transition"
          >
            <ArrowLeft size={19} />
            Back to dashboard
          </Link>

          <Link
            to="/candidate/findjobs"
            className="px-4 py-2.5 bg-blue-600 text-white rounded-lg text-sm font-semibold hover:bg-blue-700 transition"
          >
            Find Jobs
          </Link>

        </div>

      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">

        {/* Page Heading */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">

          <div>

            <p className="text-sm font-semibold tracking-wider text-blue-600">
              CANDIDATE DASHBOARD
            </p>

            <h1 className="mt-2 text-3xl sm:text-4xl font-bold text-slate-900">
              My Applications
            </h1>

            <p className="mt-3 text-slate-600">
              Track the progress of your job applications.
            </p>

          </div>

          <div className="flex items-center gap-2 text-sm text-slate-500">

            <BriefcaseBusiness
              size={18}
              className="text-blue-600"
            />

            {applications.length} applications

          </div>

        </div>

        {/* Filters */}
        <div className="mt-8 flex gap-2 overflow-x-auto pb-2">

         {filters.map((filter) => (

  <button
    key={filter.value}
    onClick={() => setActiveFilter(filter.value)}
    className={`whitespace-nowrap px-4 py-2.5 rounded-lg text-sm font-medium transition ${
      activeFilter === filter.value
        ? "bg-blue-600 text-white"
        : "bg-white border border-slate-200 text-slate-600 hover:border-blue-300 hover:text-blue-600"
    }`}
  >
    {filter.label}
  </button>

))}

        </div>

        {/* Applications */}
        <div className="mt-6 space-y-4">

          {filteredApplications.length > 0 ? (

            filteredApplications.map((application) => (

              <div
                key={application.id}
                className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 hover:border-blue-200 transition"
              >

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">

                  {/* Left */}
                  <div className="flex items-start gap-4">

                    <div className="w-12 h-12 shrink-0 rounded-xl bg-blue-50 flex items-center justify-center">

                      <Building2
                        size={23}
                        className="text-blue-600"
                      />

                    </div>

                    <div>

                      <p className="text-sm font-medium text-blue-600">
                        {application.job.company}
                      </p>

                      <h2 className="mt-1 text-lg font-semibold text-slate-900">
                        {application.job.title}
                      </h2>

                      <div className="flex flex-wrap gap-x-4 gap-y-2 mt-3 text-sm text-slate-500">

                        <span className="flex items-center gap-1.5">

                          <MapPin size={16} />

                          {application.job.location}

                        </span>

                        <span className="flex items-center gap-1.5">

                          <CalendarDays size={16} />

                          Applied {application.date}

                        </span>

                      </div>

                    </div>

                  </div>

                  {/* Right */}
                  <div className="flex sm:flex-col items-center sm:items-end justify-between gap-4">

                    <span
                      className={`px-3 py-1.5 rounded-full border text-xs font-semibold ${getStatusStyle(
                        application.status
                      )}`}
                    >
                      {application.status}
                    </span>

                    <Link
                      to={`/candidate/jobs/${application.id}`}
                      className="flex items-center gap-1 text-sm font-semibold text-blue-600 hover:text-blue-700"
                    >
                      View Job

                      <ChevronRight size={17} />

                    </Link>

                  </div>

                </div>

              </div>

            ))

          ) : (

            <div className="bg-white border border-slate-200 rounded-2xl py-16 text-center">

              <div className="w-14 h-14 mx-auto rounded-full bg-slate-100 flex items-center justify-center">

                <Search
                  size={24}
                  className="text-slate-400"
                />

              </div>

              <h2 className="mt-5 text-lg font-semibold text-slate-900">
                No applications found
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                You don't have any applications with this status.
              </p>

              <button
                onClick={() => setActiveFilter("All")}
                className="mt-5 text-sm font-semibold text-blue-600 hover:text-blue-700"
              >
                View all applications
              </button>

            </div>

          )}

        </div>

      </main>

    </div>
  );
}

export default MyApplications;