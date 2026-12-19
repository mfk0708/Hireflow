import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import {
  Search,
  MapPin,
  BriefcaseBusiness,
  SlidersHorizontal,
  X,
} from "lucide-react";
import BackToDashboard from "../../components/BackToDashboard";
import API_URL from "../../config/api_url";

function SearchCandidates() {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");
  const [experience, setExperience] = useState("");

  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCandidates = async () => {
      try {
        setLoading(true);
        setError("");

        const token =
          localStorage.getItem("access_token") ||
          sessionStorage.getItem("access_token");

        const response = await axios.get(`${API_URL}/users`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const users = Array.isArray(response.data)
          ? response.data
          : [response.data];

        const formattedCandidates = users
          .filter(
            (user) =>
              user.role === "candidate" &&
              user.candidate_profile
          )
          .map((user) => {
            const profile = user.candidate_profile;

            return {
              id: user.id,
              name: user.name || "Unknown Candidate",
              email: user.email || "",
              role:
                profile.professional_title ||
                "Candidate",
              location:
                profile.location ||
                "Not specified",
              experience:
                profile.years_of_experience !== null &&
                profile.years_of_experience !== undefined
                  ? `${profile.years_of_experience} Years`
                  : "Not specified",
              experienceValue:
                profile.years_of_experience || 0,
              skills: profile.skills || [],
              profileImage: profile.profile_image,
              resume: profile.resume,
              profile,
            };
          });

        setCandidates(formattedCandidates);
      } catch (err) {
        console.error("Error fetching candidates:", err);

        setError(
          err.response?.data?.detail ||
            "Unable to load candidates."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchCandidates();
  }, []);

  const filteredCandidates = candidates.filter((candidate) => {
    const searchTerm = search.toLowerCase();

    const matchesSearch =
      candidate.name.toLowerCase().includes(searchTerm) ||
      candidate.role.toLowerCase().includes(searchTerm) ||
      candidate.skills.some((skill) =>
        skill.toLowerCase().includes(searchTerm)
      );

    const matchesLocation =
      !location ||
      candidate.location
        .toLowerCase()
        .includes(location.toLowerCase());

    const matchesExperience =
      !experience ||
      candidate.experience === experience;

    return (
      matchesSearch &&
      matchesLocation &&
      matchesExperience
    );
  });

  const clearFilters = () => {
    setSearch("");
    setLocation("");
    setExperience("");
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <p className="text-slate-600">
          Loading candidates...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <BackToDashboard />

      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div>
            <h1 className="text-xl font-bold text-slate-900 sm:text-2xl">
              Search Candidates
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Discover candidates that match your hiring needs.
            </p>
          </div>

          <button
            onClick={() => navigate("/recruiter/dashboard")}
            className="text-sm font-semibold text-blue-600 hover:text-blue-700"
          >
            Dashboard
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
          <div className="mb-5 flex items-center gap-2">
            <SlidersHorizontal
              size={20}
              className="text-blue-600"
            />

            <h2 className="font-semibold text-slate-900">
              Find the right candidate
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="relative">
              <Search
                size={19}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Name, role, or skill"
                className="w-full rounded-lg border border-slate-300 py-3 pl-10 pr-4 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div className="relative">
              <MapPin
                size={19}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Location"
                className="w-full rounded-lg border border-slate-300 py-3 pl-10 pr-4 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <select
              value={experience}
              onChange={(e) => setExperience(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            >
              <option value="">Any experience</option>
              <option value="0 Years">0 Years</option>
              <option value="1 Years">1 Years</option>
              <option value="2 Years">2 Years</option>
              <option value="3 Years">3 Years</option>
              <option value="4 Years">4 Years</option>
              <option value="5 Years">5 Years</option>
            </select>
          </div>

          <div className="mt-4 flex justify-end">
            <button
              onClick={clearFilters}
              className="flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-slate-900"
            >
              <X size={17} />
              Clear filters
            </button>
          </div>
        </section>

        {error && (
          <div className="mt-6 rounded-lg bg-red-50 p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        <section className="mt-8">
          <div className="mb-5">
            <h2 className="text-lg font-semibold text-slate-900">
              Available Candidates
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              {filteredCandidates.length} candidates found
            </p>
          </div>

          {filteredCandidates.length > 0 ? (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {filteredCandidates.map((candidate) => (
                <div
                  key={candidate.id}
                  className="rounded-xl border border-slate-200 bg-white p-5 transition hover:border-blue-300"
                >
                  <div className="flex items-start gap-3">
                    {candidate.profileImage ? (
                      <img
                        src={candidate.profileImage}
                        alt={candidate.name}
                        className="h-12 w-12 rounded-full object-cover"
                      />
                    ) : (
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-50 font-semibold text-blue-600">
                        {candidate.name
                          .split(" ")
                          .map((name) => name[0])
                          .join("")
                          .toUpperCase()}
                      </div>
                    )}

                    <div>
                      <h3 className="font-semibold text-slate-900">
                        {candidate.name}
                      </h3>

                      <p className="text-sm text-slate-500">
                        {candidate.role}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 space-y-3">
                    <div className="flex items-center gap-2 text-sm text-slate-600">
                      <MapPin size={17} />
                      {candidate.location}
                    </div>

                    <div className="flex items-center gap-2 text-sm text-slate-600">
                      <BriefcaseBusiness size={17} />
                      {candidate.experience} experience
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {candidate.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-600"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  <button
                    onClick={() =>
                      navigate(
                        `/recruiter/candidates/${candidate.id}`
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
              <Search
                size={40}
                className="mx-auto text-slate-300"
              />

              <h3 className="mt-4 font-semibold text-slate-900">
                No candidates found
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                Try changing your search or filters.
              </p>

              <button
                onClick={clearFilters}
                className="mt-5 text-sm font-semibold text-blue-600 hover:text-blue-700"
              >
                Clear filters
              </button>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default SearchCandidates;