import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import {
  ArrowLeft,
  MapPin,
  BriefcaseBusiness,
  Users,
  CalendarDays,
  Pencil,
  XCircle,
  Trash2,
} from "lucide-react";

import BackToDashboard from "../../components/BackToDashboard";
import API_URL from "../../config/api_url";

function RecruiterJobDetails() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [job, setJob] = useState(null);
  const [status, setStatus] = useState("Active");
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
    const fetchJob = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await axios.get(`${API_URL}/jobs/${id}`, {
          headers: getAuthHeaders(),
        });

        const data = response.data;

        const formattedJob = {
          ...data,

          type: data.job_type || data.type || "Not specified",

          description:
            data.desc ||
            data.description ||
            "No description provided.",

          applications: Array.isArray(data.applications)
            ? data.applications
            : [],

          applicants: Array.isArray(data.applications)
            ? data.applications.length
            : 0,

          posted: data.created_at
            ? new Date(data.created_at).toLocaleDateString()
            : "Unknown",

          status: data.status || "Active",

          requirements: Array.isArray(data.requirements)
            ? data.requirements
            : [],

          skills: Array.isArray(data.skills)
            ? data.skills
            : [],
        };

        setJob(formattedJob);
        setStatus(formattedJob.status);
      } catch (err) {
        console.error("Error fetching job:", err);

        setError(
          err.response?.data?.detail ||
            "Unable to load job details."
        );
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchJob();
    }
  }, [id]);

  const handleCloseJob = async () => {
    const confirmed = window.confirm(
      "Are you sure you want to close this job?"
    );

    if (!confirmed) return;

    try {
      await axios.patch(
        `${API_URL}/jobs/${id}`,
        {
          status: "Closed",
        },
        {
          headers: getAuthHeaders(),
        }
      );

      setStatus("Closed");

      setJob((previousJob) => ({
        ...previousJob,
        status: "Closed",
      }));
    } catch (err) {
      console.error("Error closing job:", err);

      alert(
        err.response?.data?.detail ||
          "Unable to close this job."
      );
    }
  };

  const handleDeleteJob = async () => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this job? This action cannot be undone."
    );

    if (!confirmed) return;

    try {
      await axios.delete(`${API_URL}/jobs/${id}`, {
        headers: getAuthHeaders(),
      });

      alert("Job deleted successfully.");

      navigate("/recruiter/jobs");
    } catch (err) {
      console.error("Error deleting job:", err);

      alert(
        err.response?.data?.detail ||
          "Unable to delete this job."
      );
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <p className="text-slate-600">
          Loading job details...
        </p>
      </div>
    );
  }

  if (error || !job) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-slate-900">
            Job not found
          </h1>

          <p className="mt-2 text-slate-500">
            {error || "This job does not exist."}
          </p>

          <button
            onClick={() => navigate("/recruiter/jobs")}
            className="mt-5 text-sm font-semibold text-blue-600 hover:text-blue-700"
          >
            Back to My Jobs
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <BackToDashboard />

      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex min-h-20 max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <button
            onClick={() => navigate("/recruiter/jobs")}
            className="flex items-center gap-2 text-sm font-semibold text-slate-600 transition hover:text-blue-600"
          >
            <ArrowLeft size={19} />
            Back to My Jobs
          </button>

          <div className="flex flex-wrap items-center justify-end gap-3">
            <button
              onClick={() =>
                navigate(`/recruiter/jobs/${job.id}/edit`)
              }
              className="flex items-center gap-2 rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              <Pencil size={17} />
              Edit Job
            </button>

            {status === "Active" && (
              <button
                onClick={handleCloseJob}
                className="flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-700"
              >
                <XCircle size={17} />
                Close Job
              </button>
            )}

            <button
              onClick={handleDeleteJob}
              className="flex items-center gap-2 rounded-lg border border-red-300 px-4 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-50"
            >
              <Trash2 size={17} />
              Delete Job
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
        <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-start">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
                  {job.title}
                </h1>

                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    status === "Active"
                      ? "bg-green-50 text-green-700"
                      : "bg-slate-100 text-slate-600"
                  }`}
                >
                  {status}
                </span>
              </div>

              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-600">
                <div className="flex items-center gap-2">
                  <MapPin size={18} />
                  {job.location || "Not specified"}
                </div>

                <div className="flex items-center gap-2">
                  <BriefcaseBusiness size={18} />
                  {job.type}
                </div>

                <div className="flex items-center gap-2">
                  <CalendarDays size={18} />
                  {job.experience || "Not specified"}
                </div>
              </div>
            </div>

            <button
              onClick={() =>
                navigate(`/recruiter/jobs/${job.id}/applicants`)
              }
              className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              <Users size={18} />
              View Applicants ({job.applicants})
            </button>
          </div>

          <div className="mt-8 border-t border-slate-200 pt-6">
            <p className="text-sm text-slate-500">
              Salary
            </p>

            <p className="mt-1 text-lg font-semibold text-slate-900">
              {job.salary || "Not specified"}
            </p>

            <p className="mt-5 text-sm text-slate-400">
              Posted {job.posted}
            </p>
          </div>
        </section>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
          <h2 className="text-xl font-bold text-slate-900">
            Job Description
          </h2>

          <p className="mt-4 whitespace-pre-line leading-7 text-slate-600">
            {job.description}
          </p>
        </section>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
          <h2 className="text-xl font-bold text-slate-900">
            Requirements
          </h2>

          {job.requirements.length > 0 ? (
            <ul className="mt-5 space-y-3">
              {job.requirements.map((requirement, index) => (
                <li
                  key={index}
                  className="flex items-start gap-3 text-slate-600"
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />

                  {typeof requirement === "string"
                    ? requirement
                    : requirement.text ||
                      requirement.name ||
                      ""}
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-4 text-slate-500">
              No requirements specified.
            </p>
          )}
        </section>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
          <h2 className="text-xl font-bold text-slate-900">
            Required Skills
          </h2>

          {job.skills.length > 0 ? (
            <div className="mt-5 flex flex-wrap gap-3">
              {job.skills.map((skill, index) => (
                <span
                  key={index}
                  className="rounded-full bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700"
                >
                  {typeof skill === "string"
                    ? skill
                    : skill.name || skill.skill || ""}
                </span>
              ))}
            </div>
          ) : (
            <p className="mt-4 text-slate-500">
              No skills specified.
            </p>
          )}
        </section>
      </main>
    </div>
  );
}

export default RecruiterJobDetails;