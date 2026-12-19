import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import BackToDashboard from "../../components/BackToDashboard";
import {
  Search,
  MapPin,
  BriefcaseBusiness,
  Check,
  X,
  Filter,
} from "lucide-react";
import axios from "axios";
import API_URL from "../../config/api_url";

function Applicants() {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [selectedJob, setSelectedJob] = useState("All Jobs");
  const [applicants, setApplicants] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const getAuthHeaders = () => {
    const token =
      localStorage.getItem("access_token") ||
      sessionStorage.getItem("access_token");

    return {
      Authorization: `Bearer ${token}`,
    };
  };

  useEffect(() => {
    const fetchApplicants = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await axios.get(`${API_URL}/applications`, {
          headers: getAuthHeaders(),
        });

        const data = response.data;
        console.log("Applicants fetched:", data);
const formattedApplicants = data.map((application) => ({
  id: application.id,

  // Candidate's user ID used for the profile page
  user_id: application.user_id,

  name: application.user?.name || "Unknown Candidate",

  role: application.user?.candidate_profile?.professional_title ||
    application.user?.role ||
    "Applicant",

  job: application.job?.title || "Unknown Job",

  location: application.user?.candidate_profile?.location ||
    application.job?.location ||
    "Not specified",

  experience:
    application.user?.candidate_profile?.years_of_experience != null
      ? `${application.user.candidate_profile.years_of_experience} years`
      : "Not specified",

  skills: application.user?.candidate_profile?.skills || [],

  status:
    application.status === "pending"
      ? "Applied"
      : application.status,
}));

        setApplicants(formattedApplicants);

        const uniqueJobs = [
          ...new Set(
            formattedApplicants
              .map((applicant) => applicant.job)
              .filter(Boolean)
          ),
        ];

        setJobs(uniqueJobs);
      } catch (err) {
        console.error("Error fetching applicants:", err);

        setError(
          err.response?.data?.detail || "Unable to load applicants."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchApplicants();
  }, []);

  const filteredApplicants = applicants.filter((applicant) => {
    const searchTerm = search.toLowerCase();

    const matchesSearch =
      applicant.name.toLowerCase().includes(searchTerm) ||
      applicant.role.toLowerCase().includes(searchTerm) ||
      applicant.job.toLowerCase().includes(searchTerm) ||
      applicant.skills.some((skill) =>
        skill.toLowerCase().includes(searchTerm)
      );

    const matchesJob =
      selectedJob === "All Jobs" || applicant.job === selectedJob;

    return matchesSearch && matchesJob;
  });

  const updateApplicationStatus = async (
    applicationId,
    newStatus
  ) => {
    try {
      await axios.patch(
        `${API_URL}/applications/${applicationId}`,
        {
          status: newStatus,
        },
        {
          headers: getAuthHeaders(),
        }
      );

      setApplicants((currentApplicants) =>
        currentApplicants.map((applicant) =>
          applicant.id === applicationId
            ? {
                ...applicant,
                status: newStatus,
              }
            : applicant
        )
      );
    } catch (err) {
      console.error("Error updating application status:", err);

      alert(
        err.response?.data?.detail ||
          "Unable to update application status."
      );
    }
  };

  const handleShortlist = (applicantId) => {
    updateApplicationStatus(applicantId, "Shortlisted");
  };

  const handleReject = (applicantId) => {
    updateApplicationStatus(applicantId, "Rejected");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <p className="text-slate-600">Loading applicants...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <BackToDashboard />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div>
          <p className="text-sm font-semibold tracking-wider text-blue-600">
            RECRUITMENT
          </p>

          <h1 className="mt-2 text-3xl font-bold text-slate-900">
            Applicants
          </h1>

          <p className="mt-3 text-slate-600">
            Review and manage candidates across all your job postings.
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-4 md:flex-row">
          <div className="relative flex-1">
            <Search
              size={19}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="text"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search applicants..."
              className="w-full rounded-lg border border-slate-300 bg-white py-3 pl-11 pr-4 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <div className="relative">
            <Filter
              size={18}
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <select
              value={selectedJob}
              onChange={(event) => setSelectedJob(event.target.value)}
              className="w-full appearance-none rounded-lg border border-slate-300 bg-white py-3 pl-11 pr-10 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 md:w-56"
            >
              <option value="All Jobs">All Jobs</option>

              {jobs.map((job) => (
                <option key={job} value={job}>
                  {job}
                </option>
              ))}
            </select>
          </div>
        </div>

        {error && (
          <p className="mt-6 rounded-lg bg-red-50 p-4 text-sm text-red-600">
            {error}
          </p>
        )}

        <p className="mt-6 text-sm text-slate-500">
          {filteredApplicants.length} applicant
          {filteredApplicants.length !== 1 ? "s" : ""}
        </p>

        <div className="mt-4 space-y-4">
          {filteredApplicants.map((applicant) => (
            <div
              key={applicant.id}
              className="rounded-xl border border-slate-200 bg-white p-5"
            >
              <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-start">
                <div className="flex gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-blue-50 font-semibold text-blue-600">
                    {applicant.name
                      .split(" ")
                      .map((name) => name[0])
                      .join("")}
                  </div>

                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <div>
                        <h2 className="font-semibold text-slate-900">
                          {applicant.name}
                        </h2>

                        <p className="mt-1 text-sm text-slate-500">
                          {applicant.role}
                        </p>
                      </div>

                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          applicant.status === "Shortlisted"
                            ? "bg-green-50 text-green-700"
                            : applicant.status === "Rejected"
                            ? "bg-red-50 text-red-700"
                            : "bg-blue-50 text-blue-700"
                        }`}
                      >
                        {applicant.status}
                      </span>
                    </div>

                    <p className="mt-3 text-sm font-medium text-blue-600">
                      Applied for: {applicant.job}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3 text-sm text-slate-500">
                      <div className="flex items-center gap-1.5">
                        <MapPin size={17} />
                        {applicant.location}
                      </div>

                      <div className="flex items-center gap-1.5">
                        <BriefcaseBusiness size={17} />
                        {applicant.experience} experience
                      </div>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {applicant.skills.map((skill, index) => (
                        <span
                          key={`${applicant.id}-${skill}-${index}`}
                          className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-600"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3">
                  <button
                    onClick={() =>
                      navigate(
                        `/recruiter/candidates/${applicant.user_id}`
                      )
                    }
                    className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                  >
                    View Profile
                  </button>

                  {applicant.status === "Applied" && (
                    <>
                      <button
                        onClick={() =>
                          handleShortlist(applicant.id)
                        }
                        className="flex items-center gap-2 rounded-lg bg-green-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-green-700"
                      >
                        <Check size={17} />
                        Shortlist
                      </button>

                      <button
                        onClick={() => handleReject(applicant.id)}
                        className="flex items-center gap-2 rounded-lg border border-red-200 px-4 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-50"
                      >
                        <X size={17} />
                        Reject
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}

          {filteredApplicants.length === 0 && (
            <div className="rounded-xl border border-slate-200 bg-white py-16 text-center">
              <h3 className="font-semibold text-slate-900">
                No applicants found
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                Try changing your search or job filter.
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default Applicants;