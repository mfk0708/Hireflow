import { useState,useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import {
  Plus,
  MapPin,
  BriefcaseBusiness,
  Users,
  MoreVertical,
  Search,
} from "lucide-react";
import BackToDashboard from "../../components/BackToDashboard";
import API_URL from "../../config/api_url";

function MyJobs() {
const navigate = useNavigate();
const [openMenu, setOpenMenu] = useState(null);
const [jobs, setJobs] = useState([]);
const [search, setSearch] = useState("");

useEffect(() => {
  const fetchJobs = async () => {
    try{
      const token = localStorage.getItem("access_token") || sessionStorage.getItem("access_token");

      const response = await axios.get(`${API_URL}/jobs`, {
        headers:{
          Authorization: `Bearer ${token}`
        }
      }
        )
        console.log("Jobs fetched:", response.data);
         setJobs(response.data)
    }
    catch(error){
      console.error("Error fetching jobs:", error);
    }
  }
  fetchJobs();
},[])

  const filteredJobs = jobs.filter((job) =>
    job.title.toLowerCase().includes(search.toLowerCase())
  );
  const handleCloseJob = (jobId) => {
  setJobs((currentJobs) =>
    currentJobs.map((job) =>
      job.id === jobId
        ? { ...job, status: "Closed" }
        : job
    )
  );

  setOpenMenu(null);
};

  return (
    <div className="min-h-screen bg-slate-50">
        <BackToDashboard/>

      {/* Header */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

          <div>
            <h1 className="text-xl font-bold text-slate-900">
              My Jobs
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Manage and track your job postings.
            </p>
          </div>

          <button
            onClick={() => navigate("/recruiter/post-job")}
            className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            <Plus size={18} />
            Post a Job
          </button>

        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">

        {/* Stats */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">

          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <p className="text-sm text-slate-500">
              Total Jobs
            </p>

            <p className="mt-2 text-3xl font-bold text-slate-900">
              {jobs.length}
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <p className="text-sm text-slate-500">
              Active Jobs
            </p>

            <p className="mt-2 text-3xl font-bold text-green-600">
              {jobs.filter((job) => job.status === "Active").length}
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <p className="text-sm text-slate-500">
              Total Applicants
            </p>

            <p className="mt-2 text-3xl font-bold text-blue-600">
              {jobs.reduce(
  (total, job) => total + (Number(job.applicants) || 0),
  0
)}
            </p>
          </div>

        </div>

        {/* Search */}
        <div className="relative mt-8 max-w-xl">

          <Search
            size={19}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search your jobs..."
            className="w-full rounded-lg border border-slate-300 bg-white py-3 pl-11 pr-4 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />

        </div>

        {/* Job List */}
        <div className="mt-6 space-y-4">

          {filteredJobs.map((job) => (

            <div
              key={job.id}
              className="rounded-xl border border-slate-200 bg-white p-5 transition hover:border-slate-300"
            >

              <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-start">

                <div>

                  <div className="flex items-center gap-3">

                    <h2 className="text-lg font-semibold text-slate-900">
                      {job.title}
                    </h2>

                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        job.status === "Active"
                          ? "bg-green-50 text-green-700"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {job.status || "Active"}
                    </span>

                  </div>

                  <div className="mt-4 flex flex-wrap gap-4 text-sm text-slate-500">

                    <div className="flex items-center gap-1.5">
                      <MapPin size={17} />
                      {job.location}
                    </div>

                    <div className="flex items-center gap-1.5">
                      <BriefcaseBusiness size={17} />
                      {job.job_type}
                    </div>

                    <div className="flex items-center gap-1.5">
                      <Users size={17} />
                      {job.applicants} Applicants
                    </div>

                  </div>

                  <p className="mt-4 text-sm text-slate-400">
                   Posted {new Date(job.created_at).toLocaleDateString()}
                  </p>

                </div>

                <div className="flex items-center gap-3">

                  <button
                    onClick={() =>
                      navigate(`/recruiter/jobs/${job.id}`)
                    }
                    className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                  >
                    View Job
                  </button>

                 <div className="relative">
  <button
    onClick={() =>
      setOpenMenu(
        openMenu === job.id ? null : job.id
      )
    }
    className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100"
  >
    <MoreVertical size={20} />
  </button>

  {openMenu === job.id && (
    <div className="absolute right-0 top-11 z-10 w-40 rounded-lg border border-slate-200 bg-white py-2 shadow-lg">

      <button
        onClick={() =>
          navigate(`/recruiter/jobs/${job.id}/edit`)
        }
        className="w-full px-4 py-2 text-left text-sm text-slate-700 transition hover:bg-slate-50"
      >
        Edit Job
      </button>

      {job.status === "Active" && (
        <button
          onClick={() => handleCloseJob(job.id)}
          className="w-full px-4 py-2 text-left text-sm text-red-600 transition hover:bg-red-50"
        >
          Close Job
        </button>
      )}

    </div>
  )}
</div>

                </div>

              </div>

            </div>

          ))}

        </div>

      </main>

    </div>
  );
}

export default MyJobs;