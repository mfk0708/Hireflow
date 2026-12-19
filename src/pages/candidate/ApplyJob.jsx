import {
  ArrowLeft,
  BriefcaseBusiness,
  Building2,
  MapPin,
  Upload,
  FileText,
  CheckCircle2,
} from "lucide-react";

import { useState, useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import BackToDashboard from "../../components/BackToDashboard";
import API_URL from "../../config/api_url";
import axios from "axios";

function ApplyJob() {
  const { id } = useParams();
  const navigate = useNavigate();

  const token =
    localStorage.getItem("access_token") ||
    sessionStorage.getItem("access_token");

  const [job, setJob] = useState(null);
  const [resume, setResume] = useState(null);
  const [coverLetter, setCoverLetter] = useState("");
  const [applied,setApplied]=useState(false)
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  // Fetch job details
  const fetchJob = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get(
        `${API_URL}/jobs/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setJob(response.data);
    } catch (error) {
      console.error(error);
      setError("Unable to load job details.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJob();
  }, [id]);


  // Submit application
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!resume) {
      setError("Please upload your resume.");
      return;
    }

    try {
      setSubmitting(true);
      setError("");

      const formData = new FormData();

      formData.append("job_id", id);
      formData.append("resume", resume);

      if (coverLetter.trim()) {
        formData.append("cover_letter", coverLetter);
      }

      await axios.post(
        `${API_URL}/applications/`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setSubmitted(true);

    } catch (error) {
      console.error(
        error.response?.data || error
      );

      setError(
        error.response?.data?.detail ||
        "Unable to submit application."
      );

    } finally {
      setSubmitting(false);
    }
  };


  // Loading
  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <p className="text-slate-500">
          Loading job...
        </p>
      </div>
    );
  }


  // Job not found
  if (!job) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">

        <BackToDashboard />

        <div className="text-center">

          <h1 className="text-2xl font-bold text-slate-900">
            Job not found
          </h1>

          <Link
            to="/candidate/findjobs"
            className="inline-block mt-5 px-5 py-3 bg-blue-600 text-white rounded-lg font-semibold"
          >
            Back to Jobs
          </Link>

        </div>

      </div>
    );
  }


  // Success page
  if (submitted) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4">

        

        <div className="w-full max-w-md bg-white border border-slate-200 rounded-2xl p-8 text-center shadow-sm">

          <div className="w-16 h-16 mx-auto rounded-full bg-emerald-50 flex items-center justify-center">

            <CheckCircle2
              size={36}
              className="text-emerald-600"
            />

          </div>

          <h1 className="mt-6 text-2xl font-bold text-slate-900">
            Application submitted!
          </h1>

          <p className="mt-3 text-slate-600 leading-6">

            Your application for the{" "}

            <span className="font-semibold text-slate-800">
              {job.title}
            </span>{" "}

            position at{" "}

            <span className="font-semibold text-slate-800">
              {job.company}
            </span>{" "}

            has been submitted successfully.

          </p>

          <button
            onClick={() => navigate("/candidate/dashboard")}
            className="w-full mt-7 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            Go to Dashboard
          </button>

          <Link
            to="/candidate/findjobs"
            className="block mt-4 text-sm font-semibold text-blue-600 hover:text-blue-700"
          >
            Browse more jobs
          </Link>

        </div>

      </div>
    );
  }


  return (
    <div className="min-h-screen bg-slate-50">



      {/* Header */}
      <header className="bg-white border-b border-slate-200">

        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-20 flex items-center">

          <Link
            to={`/candidate/jobs/${job.id}`}
            className="flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-blue-600 transition"
          >

            <ArrowLeft size={19} />

            Back to job

          </Link>

        </div>

      </header>


      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8 lg:py-12">

        {/* Heading */}
        <div>

          <p className="text-sm font-semibold tracking-wider text-blue-600">
            JOB APPLICATION
          </p>

          <h1 className="mt-2 text-3xl sm:text-4xl font-bold text-slate-900">
            Apply for this position
          </h1>

          <p className="mt-3 text-slate-600">
            Review the job details and submit your application.
          </p>

        </div>


        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 mt-8">

          {/* Application Form */}
          <div className="lg:col-span-2">

            <form
              onSubmit={handleSubmit}
              className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-8"
            >

              {/* Error */}
              {error && (
                <div className="p-4 bg-red-50 border border-red-200 text-red-600 rounded-lg text-sm">
                  {error}
                </div>
              )}


              {/* Resume */}
              <div>

                <div>

                  <h2 className="text-lg font-semibold text-slate-900">
                    Resume
                  </h2>

                  <p className="mt-1 text-sm text-slate-500">
                    Upload the resume you want to use for this application.
                  </p>

                </div>


                <label className="mt-5 flex flex-col items-center justify-center w-full min-h-44 border-2 border-dashed border-slate-300 rounded-xl cursor-pointer hover:border-blue-400 hover:bg-blue-50/30 transition">

                  <input
                    type="file"
                    accept=".pdf,.doc,.docx"
                    className="hidden"
                    required
                    onChange={(e) => {
                      if (e.target.files[0]) {
                        setResume(e.target.files[0]);
                      }
                    }}
                  />


                  {resume ? (

                    <div className="text-center px-4">

                      <div className="w-12 h-12 mx-auto rounded-xl bg-blue-50 flex items-center justify-center">

                        <FileText
                          size={24}
                          className="text-blue-600"
                        />

                      </div>

                      <p className="mt-3 text-sm font-semibold text-slate-800">
                        {resume.name}
                      </p>

                      <p className="mt-1 text-xs text-slate-500">
                        Click to choose a different file
                      </p>

                    </div>

                  ) : (

                    <div className="text-center px-4">

                      <div className="w-12 h-12 mx-auto rounded-xl bg-blue-50 flex items-center justify-center">

                        <Upload
                          size={24}
                          className="text-blue-600"
                        />

                      </div>

                      <p className="mt-3 text-sm font-semibold text-slate-800">
                        Upload your resume
                      </p>

                      <p className="mt-1 text-xs text-slate-500">
                        PDF, DOC, or DOCX
                      </p>

                    </div>

                  )}

                </label>

              </div>


              {/* Cover Letter */}
              <div>

                <h2 className="text-lg font-semibold text-slate-900">
                  Cover Letter
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Tell the recruiter why you are a good fit for this role.
                </p>


                <textarea
                  value={coverLetter}
                  onChange={(e) => setCoverLetter(e.target.value)}
                  placeholder="Write a short message to the recruiter..."
                  rows="8"
                  className="mt-5 w-full px-4 py-3 border border-slate-300 rounded-xl outline-none resize-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
                />


                <p className="mt-2 text-xs text-slate-500">
                  Optional
                </p>

              </div>


              {/* Submit */}
              <div className="pt-2 border-t border-slate-100">

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full sm:w-auto px-8 py-3.5 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {submitting
                    ? "Submitting..."
                    : "Submit Application"}
                </button>


                <p className="mt-3 text-xs text-slate-500">
                  By submitting, you confirm that the information provided is accurate.
                </p>

              </div>

            </form>

          </div>


          {/* Job Summary */}
          <aside>

            <div className="bg-white border border-slate-200 rounded-2xl p-6">

              <h2 className="text-lg font-semibold text-slate-900">
                Job summary
              </h2>


              <div className="mt-6 flex gap-4">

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

                  <h3 className="mt-1 font-semibold text-slate-900">
                    {job.title}
                  </h3>

                </div>

              </div>


              <div className="mt-7 space-y-5">

                <div className="flex gap-3">

                  <MapPin
                    size={19}
                    className="text-blue-600 shrink-0"
                  />

                  <div>

                    <p className="text-xs text-slate-500">
                      Location
                    </p>

                    <p className="mt-1 text-sm font-medium text-slate-800">
                      {job.location}
                    </p>

                  </div>

                </div>


                <div className="flex gap-3">

                  <BriefcaseBusiness
                    size={19}
                    className="text-blue-600 shrink-0"
                  />

                  <div>

                    <p className="text-xs text-slate-500">
                      Employment type
                    </p>

                    <p className="mt-1 text-sm font-medium text-slate-800">
                      {job.job_type}
                    </p>

                  </div>

                </div>

              </div>

            </div>

          </aside>

        </div>

      </main>

    </div>
  );
}

export default ApplyJob;