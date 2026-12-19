import {
  ArrowLeft,
  Building2,
  MapPin,
  BriefcaseBusiness,
  Bookmark,
  Trash2,
  Search,
} from "lucide-react";

import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import BackToDashboard from "../../components/BackToDashboard";
import axios from "axios";
import API_URL from "../../config/api_url";

function SavedJobs() {
  const [savedJobs, setSavedJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const token =
    sessionStorage.getItem("access_token") ||
    localStorage.getItem("access_token");

  const fetchSavedJob = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get(`${API_URL}/saved-jobs/`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setSavedJobs(response.data);
    } catch (error) {
      console.error("Error fetching saved jobs:", error);
      setError("Unable to load saved jobs");
    } finally {
      setLoading(false);
    }
  };


  useEffect(() => {
    fetchSavedJob();
  }, []);

  const removeJob = async (id) => {
    try {
      await axios.delete(`${API_URL}/saved-jobs/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setSavedJobs((jobs) =>
        jobs.filter((job) => job.id !== id)
      );
    } catch (error) {
      console.error("Error removing saved job:", error);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <BackToDashboard />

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

        {/* Heading */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">

          <div>

            <p className="text-sm font-semibold tracking-wider text-blue-600">
              CANDIDATE DASHBOARD
            </p>

            <h1 className="mt-2 text-3xl sm:text-4xl font-bold text-slate-900">
              Saved Jobs
            </h1>

            <p className="mt-3 text-slate-600">
              Jobs you've saved to review and apply for later.
            </p>

          </div>

          <div className="flex items-center gap-2 text-sm text-slate-500">

            <Bookmark
              size={18}
              className="text-blue-600"
            />

            {savedJobs.length} saved jobs

          </div>

        </div>

        {/* Loading */}
        {loading ? (

          <div className="text-center py-16 text-slate-500">
            Loading saved jobs...
          </div>

        ) : error ? (

          <div className="text-center py-16 text-red-500">
            {error}
          </div>

        ) : (

          <div className="mt-8">

            {savedJobs.length > 0 ? (

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                {savedJobs.map((job) => (

                  <div
                    key={job.id}
                    className="bg-white border border-slate-200 rounded-2xl p-6 hover:border-blue-200 transition"
                  >

                    {/* Top */}
                    <div className="flex items-start justify-between gap-4">

                      <div className="flex gap-4">

                        <div className="w-12 h-12 shrink-0 rounded-xl bg-blue-50 flex items-center justify-center">

                          <Building2
                            size={23}
                            className="text-blue-600"
                          />

                        </div>

                        <div>

                          <p className="text-sm font-medium text-blue-600">
                            {job.company}
                          </p>

                          <h2 className="mt-1 text-lg font-semibold text-slate-900">
                            {job.title}
                          </h2>

                        </div>

                      </div>

                      <button
                        onClick={() => removeJob(job.id)}
                        className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition"
                        title="Remove saved job"
                      >
                        <Trash2 size={19} />
                      </button>

                    </div>

                    {/* Job info */}
                    <div className="mt-6 flex flex-wrap gap-3">

                      <span className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 rounded-lg text-sm text-slate-600">
                        <MapPin size={15} />
                        {job.location}
                      </span>

                      <span className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 rounded-lg text-sm text-slate-600">
                        <BriefcaseBusiness size={15} />
                        {job.job_type}
                      </span>

                    </div>

                    {/* Bottom */}
                    <div className="mt-6 pt-5 border-t border-slate-100 flex items-center justify-between gap-4">

                      <div>

                        <p className="text-sm font-semibold text-slate-900">
                          AED {job.salary?.toLocaleString()}
                        </p>

                      </div>

                      <Link
                        to={`/candidate/jobs/${job.id}`}
                        className="px-4 py-2.5 bg-blue-600 text-white rounded-lg text-sm font-semibold hover:bg-blue-700 transition"
                      >
                        View Job
                      </Link>

                    </div>

                  </div>

                ))}

              </div>

            ) : (

              <div className="bg-white border border-slate-200 rounded-2xl py-20 px-6 text-center">

                <div className="w-16 h-16 mx-auto rounded-full bg-slate-100 flex items-center justify-center">

                  <Search
                    size={28}
                    className="text-slate-400"
                  />

                </div>

                <h2 className="mt-6 text-xl font-semibold text-slate-900">
                  No saved jobs
                </h2>

                <p className="mt-2 max-w-sm mx-auto text-sm text-slate-500 leading-6">
                  You haven't saved any jobs yet. Browse available opportunities
                  and save the ones you're interested in.
                </p>

                <Link
                  to="/candidate/findjobs"
                  className="inline-flex mt-6 px-5 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition"
                >
                  Browse Jobs
                </Link>

              </div>

            )}

          </div>

        )}

      </main>

    </div>
  );
}

export default SavedJobs;