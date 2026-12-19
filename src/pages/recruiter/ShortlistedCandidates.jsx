import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  MapPin,
  BriefcaseBusiness,
  Search,
  X,
} from "lucide-react";
import axios from "axios";
import BackToDashboard from "../../components/BackToDashboard";
import API_URL from "../../config/api_url";

function ShortlistedCandidates() {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [shortlistedCandidates, setShortlistedCandidates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const getAuthHeaders = () => {
    const token =
      localStorage.getItem("access_token") ||
      sessionStorage.getItem("access_token");

    return token
      ? {
          Authorization: `Bearer ${token}`,
        }
      : {};
  };

  useEffect(() => {
    const fetchShortlistedCandidates = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await axios.get(`${API_URL}/users`, {
          headers: getAuthHeaders(),
          withCredentials: true,
        });

        const users = response.data;

        console.log("Users:", users);

        const shortlisted = users
          .filter(
            (user) =>
              user.role === "candidate" &&
              user.approval_status?.toLowerCase() === "shortlisted"
          )
          .map((user) => {
            const profile = user.candidate_profile;

            return {
              userId: user.id,

              name: user.name || "Unknown Candidate",

              role:
                profile?.professional_title ||
                "Applicant",

              location:
                profile?.location ||
                "Location not added",

              experience:
                profile?.years_of_experience != null
                  ? `${profile.years_of_experience} Years`
                  : "Experience not added",

              skills: Array.isArray(profile?.skills)
                ? profile.skills
                : [],
            };
          });

        setShortlistedCandidates(shortlisted);
      } catch (err) {
        console.error(
          "Error fetching shortlisted candidates:",
          err.response?.data || err
        );

        const detail = err.response?.data?.detail;

        if (Array.isArray(detail)) {
          setError(
            detail
              .map((item) => {
                const location = item.loc?.join(".") || "request";
                return `${location}: ${item.msg}`;
              })
              .join(", ")
          );
        } else if (typeof detail === "string") {
          setError(detail);
        } else {
          setError("Unable to load shortlisted candidates.");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchShortlistedCandidates();
  }, []);

  const filteredCandidates = shortlistedCandidates.filter((candidate) => {
    const searchTerm = search.toLowerCase();

    return (
      candidate.name.toLowerCase().includes(searchTerm) ||
      candidate.role.toLowerCase().includes(searchTerm) ||
      candidate.location.toLowerCase().includes(searchTerm) ||
      candidate.skills.some((skill) =>
        skill.toLowerCase().includes(searchTerm)
      )
    );
  });

  const removeFromShortlist = async (userId) => {
    try {
      if (!userId) {
        setError("Candidate user ID is missing.");
        return;
      }

      console.log(
        "Removing candidate:",
        `${API_URL}/users/${userId}/approval-status`
      );

      await axios.patch(
        `${API_URL}/users/${userId}/approval-status`,
        {
          approval_status: "pending",
        },
        {
          headers: getAuthHeaders(),
          withCredentials: true,
        }
      );

      setShortlistedCandidates((currentCandidates) =>
        currentCandidates.filter(
          (candidate) => candidate.userId !== userId
        )
      );
    } catch (err) {
      console.error(
        "Error removing candidate from shortlist:",
        err.response?.data || err
      );

      const detail = err.response?.data?.detail;

      if (Array.isArray(detail)) {
        setError(
          detail
            .map((item) => {
              const location = item.loc?.join(".") || "request";
              return `${location}: ${item.msg}`;
            })
            .join(", ")
        );
      } else if (typeof detail === "string") {
        setError(detail);
      } else {
        setError("Unable to remove candidate from shortlist.");
      }
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <p className="text-slate-600">
          Loading shortlisted candidates...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <BackToDashboard />

      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <button
            onClick={() => navigate("/recruiter/dashboard")}
            className="flex items-center gap-2 text-sm font-semibold text-slate-600 transition hover:text-blue-600"
          >
            <ArrowLeft size={19} />
            Back to Dashboard
          </button>

          <h1 className="text-lg font-bold text-slate-900 sm:text-xl">
            Shortlisted Candidates
          </h1>

          <div className="w-28" />
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
              Your Shortlist
            </h2>

            <p className="mt-2 text-slate-600">
              Candidates you have saved for future consideration.
            </p>
          </div>

          <button
            onClick={() => navigate("/recruiter/candidates")}
            className="text-sm font-semibold text-blue-600 hover:text-blue-700"
          >
            Search Candidates
          </button>
        </div>

        <div className="relative mt-8 max-w-xl">
          <Search
            size={19}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            type="text"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search shortlisted candidates..."
            className="w-full rounded-lg border border-slate-300 bg-white py-3 pl-11 pr-4 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        {error && (
          <p className="mt-6 rounded-lg bg-red-50 p-4 text-sm text-red-600">
            {error}
          </p>
        )}

        <p className="mt-6 text-sm text-slate-500">
          {filteredCandidates.length} shortlisted candidate
          {filteredCandidates.length !== 1 ? "s" : ""}
        </p>

        <section className="mt-4">
          {filteredCandidates.length > 0 ? (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {filteredCandidates.map((candidate) => (
                <div
                  key={candidate.userId}
                  className="rounded-xl border border-slate-200 bg-white p-5"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-50 font-semibold text-blue-600">
                        {candidate.name
                          .split(" ")
                          .map((name) => name[0])
                          .join("")
                          .toUpperCase()}
                      </div>

                      <div>
                        <h3 className="font-semibold text-slate-900">
                          {candidate.name}
                        </h3>

                        <p className="text-sm text-slate-500">
                          {candidate.role}
                        </p>
                      </div>
                    </div>

                    <button
                      onClick={() =>
                        removeFromShortlist(candidate.userId)
                      }
                      className="text-slate-400 transition hover:text-red-500"
                      title="Remove from shortlist"
                    >
                      <X size={19} />
                    </button>
                  </div>

                  <div className="mt-5 space-y-3 text-sm text-slate-600">
                    <div className="flex items-center gap-2">
                      <MapPin size={17} />
                      {candidate.location}
                    </div>

                    <div className="flex items-center gap-2">
                      <BriefcaseBusiness size={17} />
                      {candidate.experience} experience
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {candidate.skills.map((skill, index) => (
                      <span
                        key={`${candidate.userId}-${skill}-${index}`}
                        className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-600"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  <button
                    onClick={() =>
                      navigate(
                        `/recruiter/candidates/${candidate.userId}`
                      )
                    }
                    className="mt-6 w-full rounded-lg border border-slate-300 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                  >
                    View Profile
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-slate-200 bg-white py-16 text-center">
              <h3 className="font-semibold text-slate-900">
                No shortlisted candidates
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                Search for candidates and add them to your shortlist.
              </p>

              <button
                onClick={() => navigate("/recruiter/candidates")}
                className="mt-5 text-sm font-semibold text-blue-600 hover:text-blue-700"
              >
                Search Candidates
              </button>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default ShortlistedCandidates;