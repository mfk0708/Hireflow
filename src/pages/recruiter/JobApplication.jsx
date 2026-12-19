import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import {
  ArrowLeft,
  Search,
  MapPin,
  BriefcaseBusiness,
  Check,
  X,
} from "lucide-react";
import BackToDashboard from "../../components/BackToDashboard";
import API_URL from "../../config/api_url";

function JobApplicants() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [search, setSearch] = useState("");
  const [applicants, setApplicants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchJobApplicants = async () => {
      try {
        setLoading(true);
        setError("");

        const token = localStorage.getItem("acess_token")||sessionStorage.getItem("access_token");

        const response = await axios.get(
          `${API_URL}/jobs/${id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const job = response.data;

        const formattedApplicants = job.applications.map((application) => ({
          id: application.id,
          userId: application.user_id,

          name: application.user?.name || "Unknown Applicant",

          role: application.user?.role || "Applicant",

          email: application.user?.email || "",

          location: job.location || "Not specified",

          experience: job.experience || "Not specified",

          skills: [],

          status: application.status,

          resume: application.resume,

          coverLetter: application.cover_letter,

          date: application.date,
        }));

        setApplicants(formattedApplicants);
      } catch (err) {
        console.error("Error fetching applicants:", err);

        setError(
          err.response?.data?.detail ||
            "Failed to load job applicants"
        );
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchJobApplicants();
    }
  }, [id]);

  const filteredApplicants = applicants.filter((applicant) => {
    const searchTerm = search.toLowerCase();

    return (
      applicant.name.toLowerCase().includes(searchTerm) ||
      applicant.role.toLowerCase().includes(searchTerm) ||
      applicant.skills.some((skill) =>
        skill.toLowerCase().includes(searchTerm)
      )
    );
  });

  const updateApplicationStatus = async (applicationId, status) => {
    try {
      const token = localStorage.getItem("access_token")|| sessionStorage.getItem("access_token");

      await axios.patch(
        `${API_URL}/applications/${applicationId}`,
        {
          status,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setApplicants((currentApplicants) =>
        currentApplicants.map((applicant) =>
          applicant.id === applicationId
            ? {
                ...applicant,
                status,
              }
            : applicant
        )
      );
    } catch (err) {
      console.error("Error updating application:", err);

      setError(
        err.response?.data?.detail ||
          "Failed to update application status"
      );
    }
  };

  const handleShortlist = (applicationId) => {
    updateApplicationStatus(applicationId, "shortlisted");
  };

  const handleReject = (applicationId) => {
    updateApplicationStatus(applicationId, "rejected");
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <p className="text-slate-600">Loading applicants...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <BackToDashboard />

      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-20 max-w-7xl items-center px-4 sm:px-6 lg:px-8">
          <button
            onClick={() => navigate(`/recruiter/jobs/${id}`)}
            className="flex items-center gap-2 text-sm font-semibold text-slate-600 transition hover:text-blue-600"
          >
            <ArrowLeft size={19} />
            Back to Job Details
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div>
          <p className="text-sm font-semibold tracking-wider text-blue-600">
            JOB APPLICATIONS
          </p>

          <h1 className="mt-2 text-3xl font-bold text-slate-900">
            Applicants
          </h1>

          <p className="mt-3 text-slate-600">
            Review and manage candidates who applied for this position.
          </p>
        </div>

        {error && (
          <div className="mt-6 rounded-lg bg-red-50 p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        <div className="relative mt-8 max-w-xl">
          <Search
            size={19}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search applicants..."
            className="w-full rounded-lg border border-slate-300 bg-white py-3 pl-11 pr-4 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>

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
                      .join("")
                      .toUpperCase()}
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
                          applicant.status === "shortlisted"
                            ? "bg-green-50 text-green-700"
                            : applicant.status === "rejected"
                            ? "bg-red-50 text-red-700"
                            : "bg-blue-50 text-blue-700"
                        }`}
                      >
                        {applicant.status}
                      </span>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3 text-sm text-slate-500">
                      <div className="flex items-center gap-1.5">
                        <MapPin size={17} />
                        {applicant.location}
                      </div>

                      <div className="flex items-center gap-1.5">
                        <BriefcaseBusiness size={17} />
                        {applicant.experience}
                      </div>
                    </div>

                    {applicant.skills.length > 0 && (
                      <div className="mt-4 flex flex-wrap gap-2">
                        {applicant.skills.map((skill) => (
                          <span
                            key={skill}
                            className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-600"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap gap-3">
                  <button
                    onClick={() =>
                      navigate(
                        `/recruiter/candidates/${applicant.userId}`
                      )
                    }
                    className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                  >
                    View Profile
                  </button>

                  {applicant.status === "applied" && (
                    <>
                      <button
                        onClick={() => handleShortlist(applicant.id)}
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
                Try adjusting your search.
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default JobApplicants;