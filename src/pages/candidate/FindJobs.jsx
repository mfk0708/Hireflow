import {
  Search,
  MapPin,
  Bookmark,
  BriefcaseBusiness,
  SlidersHorizontal,
  ChevronDown,
  Clock3,
  X,
} from "lucide-react";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import BackToDashboard from "../../components/BackToDashboard";
import API_URL from "../../config/api_url";
import axios from "axios";



function FindJobs() {
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [jobs, setJobs] = useState([])
  const [searchName, setSearchName] = useState('')
  const [searchLocation, setSearchLocation] = useState('')
  const [loading, setLoading] = useState(true)
  const [selectedJobTypes, setSelectedJobTypes] = useState([]);
const [selectedExperience, setSelectedExperience] = useState([]);
const [selectedWorkLocation, setSelectedWorkLocation] = useState([]);
  const [error, setError] = useState("");
  
  const [savedJobs, setSavedJobs] = useState([]);



  const token = localStorage.getItem("access_token")||sessionStorage.getItem("access_token")


  const fetchJob = async () => {
    try {
      let url = `${API_URL}/jobs`
      setLoading(true)
      setError('')

      const params = new URLSearchParams()

      if (searchName.trim()) {
        params.append('name', searchName)
      }
      if (searchLocation.trim()) {
        params.append('location', searchLocation)
      }

      if (params.toString()) {
        url += `?${params.toString()}`
      }

      const response = await axios.get(url,{
        headers:{
          Authorization:`Bearer ${token}`
        }
      })

      setJobs(response.data)
    }
    catch (error) {
      setError("unable to load please try again later")
    }

    finally {
      setLoading(false)
    }
  }
  const fetchSavedJobs = async () => {
  try {
    const response = await axios.get(`${API_URL}/saved-jobs/`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const savedJobIds = response.data.map((job) => job.id);

    setSavedJobs(savedJobIds);

  } catch (error) {
    console.error("Unable to load saved jobs", error);
  }
};


  useEffect(() => {
    fetchJob()
    fetchSavedJobs();
  }, [])

  

 const toggleSave = async (id) => {
  try {
    if (savedJobs.includes(id)) {

      // Remove saved job
      await axios.delete(`${API_URL}/saved-jobs/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setSavedJobs((current) =>
        current.filter((jobId) => jobId !== id)
      );

    } else {

      // Save job
      await axios.post(
        `${API_URL}/saved-jobs/${id}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setSavedJobs((current) => [
        ...current,
        id,
      ]);
    }

  } catch (error) {
    console.error("Failed to update saved job", error);
  }
};
const toggleJobType = (type) => {
  setSelectedJobTypes((current) =>
    current.includes(type)
      ? current.filter((item) => item !== type)
      : [...current, type]
  );
};

const toggleExperience = (level) => {
  setSelectedExperience((current) =>
    current.includes(level)
      ? current.filter((item) => item !== level)
      : [...current, level]
  );
};

const toggleWorkLocation = (location) => {
  setSelectedWorkLocation((current) =>
    current.includes(location)
      ? current.filter((item) => item !== location)
      : [...current, location]
  );
};

const clearFilters = () => {
  setSelectedJobTypes([]);
  setSelectedExperience([]);
  setSelectedWorkLocation([]);
};

const filteredJobs = jobs.filter((job) => {

  const jobTypeMatch =
    selectedJobTypes.length === 0 ||
    selectedJobTypes.includes(job.job_type);

  const experienceMatch =
    selectedExperience.length === 0 ||
    selectedExperience.includes(job.experience);

  return jobTypeMatch && experienceMatch;
});
  return (
    <div className="min-h-screen bg-slate-50">
      <BackToDashboard />

      {/* Header */}
      <header className="bg-white border-b border-slate-200">

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">

          <div className="flex items-center justify-between">

            <div>
              <p className="text-sm font-semibold text-blue-600">
                JOB SEARCH
              </p>

              <h1 className="mt-1 text-2xl sm:text-3xl font-bold text-slate-900">
                Find your next opportunity
              </h1>

              <p className="mt-2 text-sm sm:text-base text-slate-500">
                Discover jobs that match your skills and career goals.
              </p>
            </div>

            <button
              onClick={() => setMobileFiltersOpen(true)}
              className="lg:hidden flex items-center gap-2 px-4 py-2.5 border border-slate-300 rounded-lg text-sm font-medium text-slate-700 bg-white"
            >
              <SlidersHorizontal size={18} />
              Filters
            </button>

          </div>

        </div>

      </header>

      {/* Search */}
      <div className="bg-white border-b border-slate-200">

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">

          <div className="grid grid-cols-1 md:grid-cols-[1fr_1fr_auto] gap-3">

            <div className="relative">

              <Search
                size={20}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="text"
                value={searchName}
                onChange={(e) => { setSearchName(e.target.value) }}
                placeholder="Job title, skills, or keywords"
                className="w-full pl-12 pr-4 py-3.5 border border-slate-300 rounded-lg outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
              />

            </div>

            <div className="relative">

              <MapPin
                size={20}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="text"
                placeholder="Location"
                value={searchLocation}
                onChange={(e) => { setSearchLocation(e.target.value) }}
                className="w-full pl-12 pr-4 py-3.5 border border-slate-300 rounded-lg outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
              />

            </div>

            <button className="px-7 py-3.5 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition" onClick={fetchJob}>
              Search Jobs
            </button>

          </div>

        </div>

      </div>

      {/* Main */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        <div className="flex gap-8">

          {/* Desktop Filters */}
          <aside className="hidden lg:block w-64 shrink-0">

            <div className="bg-white border border-slate-200 rounded-xl p-5 sticky top-6">

              <div className="flex items-center justify-between">

                <h2 className="font-semibold text-slate-900">
                  Filters
                </h2>

                <button className="text-xs font-medium text-blue-600" onClick={clearFilters}>
                  Clear all
                </button>

              </div>

              <div className="mt-6 space-y-6">

                {/* Job Type */}
                <div>

                  <h3 className="text-sm font-semibold text-slate-800">
                    Job Type
                  </h3>

                  <div className="mt-3 space-y-3">

                    {["Full-time", "Part-time", "Contract", "Remote"].map(
                      (type) => (
                        <label
                          key={type}
                          className="flex items-center gap-3 text-sm text-slate-600 cursor-pointer"
                        >
                         <input
  type="checkbox"
  checked={selectedJobTypes.includes(type)}
  onChange={() => toggleJobType(type)}
  className="h-4 w-4 accent-blue-600"
/>

                          {type}
                        </label>
                      )
                    )}

                  </div>

                </div>

                {/* Experience */}
                <div>

                  <h3 className="text-sm font-semibold text-slate-800">
                    Experience Level
                  </h3>

                  <div className="mt-3 space-y-3">

                    {[
                      "Entry Level",
                      "1-3 years",
                      "3-5 years",
                      "5+ years",
                    ].map((level) => (
                      <label
                        key={level}
                        className="flex items-center gap-3 text-sm text-slate-600 cursor-pointer"
                      >
                      <input
  type="checkbox"
  checked={selectedExperience.includes(level)}
  onChange={() => toggleExperience(level)}
  className="h-4 w-4 accent-blue-600"
/>

                        {level}
                      </label>
                    ))}

                  </div>

                </div>

                {/* Location */}
                <div>

                  <h3 className="text-sm font-semibold text-slate-800">
                    Work Location
                  </h3>

                  <div className="mt-3 space-y-3">

                    {["On-site", "Hybrid", "Remote"].map((location) => (
                      <label
                        key={location}
                        className="flex items-center gap-3 text-sm text-slate-600 cursor-pointer"
                      >
                        <input
      type="checkbox"
      checked={selectedWorkLocation.includes(location)}
      onChange={() => toggleWorkLocation(location)}
      className="h-4 w-4 accent-blue-600"
    />

                        {location}
                      </label>
                    ))}

                  </div>

                </div>

              </div>

            </div>

          </aside>

          {/* Jobs */}
          <section className="flex-1 min-w-0">

            {/* Results Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">

              <p className="text-sm text-slate-600">
                <span className="font-semibold text-slate-900">
                  {filteredJobs.length}
                </span>{" "}
                jobs found
              </p>

              <button className="flex items-center gap-2 px-3.5 py-2.5 bg-white border border-slate-300 rounded-lg text-sm text-slate-700">

                Sort by:{" "}
                <span className="font-medium">
                  Most Recent
                </span>

                <ChevronDown size={16} />

              </button>

            </div>

            {/* Job Cards */}
            {loading ? (
              <div className="text-center py-10 text-slate-500">
                Loading jobs...
              </div>
            ) : error ? (
              <div className="text-center py-10 text-red-500">
                {error}
              </div>
            ) : jobs.length === 0 ? (
              <div className="text-center py-10 text-slate-500">
                No jobs found
              </div>
            ) : (
              <div className="space-y-4">

                {filteredJobs.map((job) => (

                  <article
                    key={job.id}
                    className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 hover:border-blue-200 hover:shadow-sm transition"
                  >

                    <div className="flex items-start gap-4">

                      {/* Company Logo */}
                      <div className="w-12 h-12 shrink-0 rounded-xl bg-blue-50 flex items-center justify-center">

                        <BriefcaseBusiness
                          size={22}
                          className="text-blue-600"
                        />

                      </div>

                      <div className="flex-1 min-w-0">

                        <div className="flex items-start justify-between gap-4">

                          <div>

                            <h2 className="text-lg font-semibold text-slate-900 hover:text-blue-600 cursor-pointer">
                              {job.title}
                            </h2>

                            <p className="mt-1 text-sm text-slate-500">
                              {job.company}
                            </p>

                          </div>

                          <button
                            onClick={() => toggleSave(job.id)}
                            className={`shrink-0 p-2 rounded-lg transition ${savedJobs.includes(job.id)
                                ? "bg-blue-50 text-blue-600"
                                : "text-slate-400 hover:bg-slate-100 hover:text-slate-600"
                              }`}
                          >
                            <Bookmark
                              size={20}
                              fill={
                                savedJobs.includes(job.id)
                                  ? "currentColor"
                                  : "none"
                              }
                            />
                          </button>

                        </div>

                        <div className="flex flex-wrap items-center gap-2 mt-4">

                          <span className="flex items-center gap-1.5 px-2.5 py-1 bg-slate-100 rounded-md text-xs text-slate-600">
                            <MapPin size={13} />
                            {job.location}
                          </span>

                          <span className="px-2.5 py-1 bg-slate-100 rounded-md text-xs text-slate-600">
                            {job.job_type}
                          </span>

                          <span className="px-2.5 py-1 bg-slate-100 rounded-md text-xs text-slate-600">
                            {job.experience}
                          </span>

                        </div>

                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-5 pt-4 border-t border-slate-100">

                          <div className="flex flex-wrap items-center gap-4 text-sm">

                            <span className="font-medium text-slate-700">
                              AED {job.salary.toLocaleString()}
                            </span>

                            <span className="flex items-center gap-1.5 text-slate-500">

                              <Clock3 size={15} />

                              {new Date(job.created_at).toLocaleDateString()}

                            </span>

                          </div>

                          <Link to={`/candidate/jobs/${job.id}`}>
                            <button className="w-full sm:w-auto px-5 py-2.5 bg-blue-600 text-white rounded-lg text-sm font-semibold hover:bg-blue-700 transition">
                              View Job
                            </button>
                          </Link>


                        </div>

                      </div>

                    </div>

                  </article>

                ))}

              </div>
            )}
            {/* Pagination */}
            <div className="flex items-center justify-center gap-2 mt-8">

              <button className="px-3 py-2 rounded-lg border border-slate-300 text-sm text-slate-500">
                Previous
              </button>

              <button className="w-9 h-9 rounded-lg bg-blue-600 text-white text-sm font-medium">
                1
              </button>

              <button className="w-9 h-9 rounded-lg border border-slate-300 text-sm text-slate-600 hover:bg-slate-100">
                2
              </button>

              <button className="w-9 h-9 rounded-lg border border-slate-300 text-sm text-slate-600 hover:bg-slate-100">
                3
              </button>

              <button className="px-3 py-2 rounded-lg border border-slate-300 text-sm text-slate-600 hover:bg-slate-100">
                Next
              </button>

            </div>

          </section>

        </div>

      </main>

      {/* Mobile Filters */}
      {mobileFiltersOpen && (

        <div className="fixed inset-0 z-50 lg:hidden">

          <div
            onClick={() => setMobileFiltersOpen(false)}
            className="absolute inset-0 bg-slate-900/40"
          />

          <div className="absolute right-0 top-0 h-full w-full max-w-sm bg-white shadow-xl overflow-y-auto">

            <div className="flex items-center justify-between p-5 border-b border-slate-200">

              <h2 className="text-lg font-semibold text-slate-900">
                Filters
              </h2>

              <button
                onClick={() => setMobileFiltersOpen(false)}
                className="p-2 rounded-lg hover:bg-slate-100"
              >
                <X size={22} />
              </button>

            </div>

            <div className="p-5 space-y-7">

              <div>

                <h3 className="text-sm font-semibold text-slate-800">
                  Job Type
                </h3>

                <div className="mt-4 space-y-3">

                  {["Full-time", "Part-time", "Contract", "Remote"].map(
                    (type) => (
                      <label
                        key={type}
                        className="flex items-center gap-3 text-sm text-slate-600"
                      >
                        <input
                          type="checkbox"
                          className="h-4 w-4 accent-blue-600"
                        />

                        {type}
                      </label>
                    )
                  )}

                </div>

              </div>

              <div>

                <h3 className="text-sm font-semibold text-slate-800">
                  Experience Level
                </h3>

                <div className="mt-4 space-y-3">

                  {[
                    "Entry Level",
                    "1-3 years",
                    "3-5 years",
                    "5+ years",
                  ].map((level) => (
                    <label
                      key={level}
                      className="flex items-center gap-3 text-sm text-slate-600"
                    >
                      <input
                        type="checkbox"
                        className="h-4 w-4 accent-blue-600"
                      />

                      {level}
                    </label>
                  ))}

                </div>

              </div>

              <div>

                <h3 className="text-sm font-semibold text-slate-800">
                  Work Location
                </h3>

                <div className="mt-4 space-y-3">

                  {["On-site", "Hybrid", "Remote"].map((location) => (
                    <label
                      key={location}
                      className="flex items-center gap-3 text-sm text-slate-600"
                    >
                      <input
                        type="checkbox"
                        className="h-4 w-4 accent-blue-600"
                      />

                      {location}
                    </label>
                  ))}

                </div>

              </div>

              <button
                onClick={() => setMobileFiltersOpen(false)}
                className="w-full py-3 bg-blue-600 text-white rounded-lg font-semibold"
              >
                Apply Filters
              </button>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}

export default FindJobs;