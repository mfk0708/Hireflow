import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import {
  ArrowLeft,
  MapPin,
  BriefcaseBusiness,
  Mail,
  Phone,
  Link,
  Download,
  GraduationCap,
  CalendarDays,
} from "lucide-react";

import BackToDashboard from "../../components/BackToDashboard";
import API_URL from "../../config/api_url";

function CandidateProfileView() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [candidate, setCandidate] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [isShortlisted, setIsShortlisted] = useState(false);
  const [showContactModal, setShowContactModal] = useState(false);
  const [message, setMessage] = useState("");
  const [messageSent, setMessageSent] = useState(false);

  useEffect(() => {
  const fetchCandidate = async () => {
    try {
      setLoading(true);
      setError("");

      const token =
        localStorage.getItem("access_token") ||
        sessionStorage.getItem("access_token");

      const response = await axios.get(`${API_URL}/users/${id}`, {
        headers: token
          ? {
              Authorization: `Bearer ${token}`,
            }
          : {},
        withCredentials: true,
      });

      const user = response.data;
      const profile = user.candidate_profile;

      if (!profile) {
        throw new Error(
          "This user does not have a candidate profile."
        );
      }

      setCandidate({
        id: user.id,
        name: user.name || "Unnamed Candidate",
        email: user.email || "Email not available",

        role:
          profile.professional_title ||
          "Professional title not added",

        location: profile.location || "Location not added",

        experience:
          profile.years_of_experience !== null &&
          profile.years_of_experience !== undefined
            ? `${profile.years_of_experience} years`
            : "Experience not added",

        phone: profile.phone || "Phone not available",

        summary:
          profile.professional_summary ||
          "No professional summary available.",

        skills: profile.skills || [],

        profileImage: profile.profile_image || null,

        resume: profile.resume || null,

        workExperience: (profile.experiences || []).map(
          (experience) => ({
            id: experience.id,
            role: experience.job_title || "Job title not added",
            company: experience.company || "Company not added",

            duration: experience.currently_working
              ? `${experience.start_year} - Present`
              : `${experience.start_year} - ${
                  experience.end_year || "N/A"
                }`,

            description:
              experience.description ||
              "No description available.",
          })
        ),

        education: (profile.educations || []).map(
          (education) => ({
            id: education.id,
            degree: education.degree || "Degree not added",
            institution:
              education.institution || "Institution not added",

            duration: `${education.start_year || "N/A"} - ${
              education.end_year || "Present"
            }`,
          })
        ),
      });
    } catch (err) {
      console.error("Error fetching candidate:", err);

      setError(
        err.response?.data?.detail ||
          err.message ||
          "Unable to load candidate profile."
      );
    } finally {
      setLoading(false);
    }
  };

  if (id) {
    fetchCandidate();
  }
}, [id]);

  const handleSendMessage = () => {
    if (message.trim()) {
      setMessageSent(true);
    }
  };

  const handleShortlist = async () => {
  try {
    const token =
      localStorage.getItem("access_token") ||
      sessionStorage.getItem("access_token");

    const newStatus = isShortlisted ? "pending" : "shortlisted";

console.log("PATCH URL:", `${API_URL}/users/${id}/approval-status`);
console.log("PATCH BODY:", {
  approval_status: newStatus,
});

    await axios.patch(
      `${API_URL}/users/${id}/approval-status`,
      {
        approval_status: newStatus,
      },
      {
        headers: token
          ? {
              Authorization: `Bearer ${token}`,
            }
          : {},
        withCredentials: true,
      }
    );

    setIsShortlisted(!isShortlisted);
  } catch (err) {
    console.error("Error updating candidate status:", err);

    setError(
      err.response?.data?.detail ||
        "Unable to update candidate status."
    );
  }
};

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <p className="text-slate-600">
          Loading candidate profile...
        </p>
      </div>
    );
  }

  if (error || !candidate) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4">
        <BackToDashboard />

        <div className="text-center">
          <h1 className="text-2xl font-bold text-slate-900">
            Candidate not found
          </h1>

          <p className="mt-2 text-sm text-red-500">
            {error || "Unable to load candidate profile."}
          </p>

          <button
            onClick={() => navigate("/recruiter/candidates")}
            className="mt-4 text-blue-600 font-semibold"
          >
            Back to Search Candidates
          </button>
        </div>
      </div>
    );
  }

  const initials = candidate.name
    .split(" ")
    .map((name) => name[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <button
            onClick={() => navigate("/recruiter/candidates")}
            className="flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-blue-600 transition"
          >
            <ArrowLeft size={19} />
            Back to Candidates
          </button>

          <button
            onClick={() => navigate("/recruiter/dashboard")}
            className="text-sm font-semibold text-blue-600 hover:text-blue-700"
          >
            Dashboard
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="flex flex-col sm:flex-row sm:items-center gap-5">
              {candidate.profileImage ? (
                <img
                  src={candidate.profileImage}
                  alt={candidate.name}
                  className="w-20 h-20 rounded-full object-cover"
                />
              ) : (
                <div className="w-20 h-20 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center text-2xl font-bold">
                  {initials}
                </div>
              )}

              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
                  {candidate.name}
                </h1>

                <p className="mt-1 text-slate-600">
                  {candidate.role}
                </p>

                <div className="mt-4 flex flex-wrap gap-4 text-sm text-slate-500">
                  <div className="flex items-center gap-1.5">
                    <MapPin size={17} />
                    {candidate.location}
                  </div>

                  <div className="flex items-center gap-1.5">
                    <BriefcaseBusiness size={17} />
                    {candidate.experience}
                  </div>
                </div>
              </div>
            </div>

            <a
              href={candidate.resume || "#"}
              target="_blank"
              rel="noopener noreferrer"
              download
              onClick={(event) => {
                if (!candidate.resume) {
                  event.preventDefault();
                }
              }}
              className={`w-full md:w-auto flex items-center justify-center gap-2 px-5 py-3 rounded-lg text-sm font-semibold transition ${
                candidate.resume
                  ? "bg-blue-600 text-white hover:bg-blue-700"
                  : "bg-slate-200 text-slate-500 cursor-not-allowed"
              }`}
            >
              <Download size={18} />
              {candidate.resume
                ? "Download Resume"
                : "Resume Not Available"}
            </a>
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">
          <div className="lg:col-span-2 space-y-8">
            <section className="bg-white border border-slate-200 rounded-xl p-6">
              <h2 className="text-lg font-semibold text-slate-900">
                Professional Summary
              </h2>

              <p className="mt-4 text-slate-600 leading-relaxed">
                {candidate.summary}
              </p>
            </section>

            <section className="bg-white border border-slate-200 rounded-xl p-6">
              <h2 className="text-lg font-semibold text-slate-900">
                Skills
              </h2>

              <div className="flex flex-wrap gap-2 mt-5">
                {candidate.skills.length > 0 ? (
                  candidate.skills.map((skill, index) => (
                    <span
                      key={`${skill}-${index}`}
                      className="px-3 py-2 bg-slate-100 rounded-lg text-sm font-medium text-slate-700"
                    >
                      {skill}
                    </span>
                  ))
                ) : (
                  <p className="text-sm text-slate-500">
                    No skills added.
                  </p>
                )}
              </div>
            </section>

            <section className="bg-white border border-slate-200 rounded-xl p-6">
              <h2 className="text-lg font-semibold text-slate-900">
                Work Experience
              </h2>

              <div className="mt-6 space-y-6">
                {candidate.workExperience.length > 0 ? (
                  candidate.workExperience.map((job) => (
                    <div
                      key={job.id}
                      className="border-l-2 border-blue-200 pl-5"
                    >
                      <h3 className="font-semibold text-slate-900">
                        {job.role}
                      </h3>

                      <p className="mt-1 text-sm font-medium text-blue-600">
                        {job.company}
                      </p>

                      <div className="mt-2 flex items-center gap-2 text-sm text-slate-500">
                        <CalendarDays size={16} />
                        {job.duration}
                      </div>

                      <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                        {job.description}
                      </p>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-slate-500">
                    No work experience added.
                  </p>
                )}
              </div>
            </section>

            <section className="bg-white border border-slate-200 rounded-xl p-6">
              <h2 className="text-lg font-semibold text-slate-900">
                Education
              </h2>

              <div className="mt-6 space-y-5">
                {candidate.education.length > 0 ? (
                  candidate.education.map((education) => (
                    <div
                      key={education.id}
                      className="flex gap-4"
                    >
                      <div className="w-10 h-10 shrink-0 rounded-lg bg-blue-50 flex items-center justify-center">
                        <GraduationCap
                          size={20}
                          className="text-blue-600"
                        />
                      </div>

                      <div>
                        <h3 className="font-semibold text-slate-900">
                          {education.degree}
                        </h3>

                        <p className="mt-1 text-sm text-slate-600">
                          {education.institution}
                        </p>

                        <p className="mt-1 text-sm text-slate-500">
                          {education.duration}
                        </p>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-slate-500">
                    No education details added.
                  </p>
                )}
              </div>
            </section>
          </div>

          <aside className="space-y-6">
            <section className="bg-white border border-slate-200 rounded-xl p-6">
              <h2 className="text-lg font-semibold text-slate-900">
                Contact Information
              </h2>

              <div className="mt-5 space-y-4">
                <div className="flex items-start gap-3">
                  <Mail
                    size={19}
                    className="text-slate-400 mt-0.5"
                  />

                  <div>
                    <p className="text-xs text-slate-500">
                      Email
                    </p>

                    <p className="text-sm text-slate-700 mt-1 break-all">
                      {candidate.email}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone
                    size={19}
                    className="text-slate-400 mt-0.5"
                  />

                  <div>
                    <p className="text-xs text-slate-500">
                      Phone
                    </p>

                    <p className="text-sm text-slate-700 mt-1">
                      {candidate.phone}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Link
                    size={19}
                    className="text-slate-400 mt-0.5"
                  />

                  <div>
                    <p className="text-xs text-slate-500">
                      LinkedIn
                    </p>

                    <p className="text-sm text-blue-600 mt-1">
                      Not provided
                    </p>
                  </div>
                </div>
              </div>
            </section>

            <section className="bg-white border border-slate-200 rounded-xl p-6">
              <h2 className="text-lg font-semibold text-slate-900">
                Recruiter Actions
              </h2>

              <div className="mt-5 space-y-3">
                <button
                  onClick={() => setShowContactModal(true)}
                  className="w-full py-3 bg-blue-600 text-white rounded-lg text-sm font-semibold hover:bg-blue-700 transition"
                >
                  Contact Candidate
                </button>

                <button
  onClick={handleShortlist}
  className={`w-full py-3 rounded-lg text-sm font-semibold transition ${
    isShortlisted
      ? "bg-green-50 border border-green-300 text-green-700"
      : "border border-slate-300 text-slate-700 hover:bg-slate-50"
  }`}
>
  {isShortlisted
    ? "Shortlisted ✓"
    : "Shortlist Candidate"}
</button>
              </div>
            </section>
          </aside>
        </div>

        {showContactModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
            <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="text-xl font-bold text-slate-900">
                    Contact {candidate.name}
                  </h2>

                  <p className="mt-1 text-sm text-slate-500">
                    Send a message to this candidate.
                  </p>
                </div>

                <button
                  onClick={() => {
                    setShowContactModal(false);
                    setMessageSent(false);
                  }}
                  className="text-xl text-slate-400 hover:text-slate-700"
                >
                  ×
                </button>
              </div>

              {!messageSent ? (
                <>
                  <textarea
                    value={message}
                    onChange={(event) =>
                      setMessage(event.target.value)
                    }
                    placeholder="Write your message..."
                    rows="6"
                    className="mt-6 w-full resize-none rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />

                  <div className="mt-5 flex justify-end gap-3">
                    <button
                      onClick={() =>
                        setShowContactModal(false)
                      }
                      className="px-4 py-2.5 rounded-lg border border-slate-300 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                    >
                      Cancel
                    </button>

                    <button
                      onClick={handleSendMessage}
                      className="px-5 py-2.5 rounded-lg bg-blue-600 text-sm font-semibold text-white hover:bg-blue-700"
                    >
                      Send Message
                    </button>
                  </div>
                </>
              ) : (
                <div className="py-10 text-center">
                  <div className="text-4xl">✓</div>

                  <h3 className="mt-4 text-lg font-semibold text-slate-900">
                    Message sent
                  </h3>

                  <p className="mt-2 text-sm text-slate-500">
                    Your message has been sent to{" "}
                    {candidate.name}.
                  </p>

                  <button
                    onClick={() => {
                      setShowContactModal(false);
                      setMessage("");
                      setMessageSent(false);
                    }}
                    className="mt-6 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
                  >
                    Done
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default CandidateProfileView;