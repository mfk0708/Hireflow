import { useEffect, useState } from "react";
import axios from "axios";
import API_URL from "../../../config/api_url";
import BackToDashboard from "../../../components/BackToDashboard";

import PersonalInformation from "./PersonalInformation";
import ProfessionalInformation from "./ProfessionalInformation";
import Education from "./Education";
import WorkExperience from "./WorkExperience";
import Skills from "./Skills";

function CandidateProfile() {
  const token =
    localStorage.getItem("access_token") ||
    sessionStorage.getItem("access_token");

  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

const normalizeSkills = (skills) => {
  if (!skills) return [];

  // Normal array: ["React", "Node.js"]
  if (Array.isArray(skills)) {
    // If backend returned an array of characters,
    // rebuild the original JSON string first.
    const isCharacterArray = skills.every(
      (item) => typeof item === "string" && item.length <= 1
    );

    if (isCharacterArray) {
      const joinedSkills = skills.join("");

      try {
        const parsed = JSON.parse(joinedSkills);

        return Array.isArray(parsed) ? parsed : [];
      } catch {
        // It may be a normal array containing one-character skills
        return skills;
      }
    }

    return skills;
  }

  // JSON string: '["React", "Node.js"]'
  if (typeof skills === "string") {
    try {
      const parsed = JSON.parse(skills);

      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  return [];
};
  const getProfile = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get(
        `${API_URL}/candidate_profile/`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = response.data;
  console.log("Skills value:", data.skills);
console.log("Skills type:", typeof data.skills);
console.log("Is array:", Array.isArray(data.skills));

      console.log("Candidate Profile:", data);

      setProfile({
        ...data,

        fullName: data.user?.name || "",
        email: data.user?.email || "",

        phone: data.phone || "",
        location: data.location || "",

        professional_title: data.professional_title || "",
        years_of_experience: data.years_of_experience ?? "",
        expected_salary: data.expected_salary ?? "",
        professional_summary: data.professional_summary || "",

        skills: normalizeSkills(data.skills),

        experiences: Array.isArray(data.experiences)
          ? data.experiences
          : [],

        educations: Array.isArray(data.educations)
          ? data.educations
          : [],

        resume: data.resume || null,
        profile_image: data.profile_image || null,
      });
    } catch (error) {
      console.error(
        "Error loading candidate profile:",
        error
      );

      setError(
        error.response?.data?.detail ||
          "Failed to load profile"
      );
    } finally {
      setLoading(false);
    }
  
  };
  

  useEffect(() => {
    getProfile();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <p className="text-slate-600">
          Loading profile...
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <p className="text-red-600">
          {error}
        </p>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <p className="text-slate-600">
          Profile not found.
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <BackToDashboard />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">

        {/* Page heading */}
        <div>
          <p className="text-sm font-semibold tracking-wider text-blue-600">
            CANDIDATE PROFILE
          </p>

          <h1 className="mt-2 text-3xl sm:text-4xl font-bold text-slate-900">
            My Profile
          </h1>

          <p className="mt-3 text-slate-600">
            Keep your profile updated to help recruiters discover you.
          </p>
        </div>

        {/* Candidate summary */}
        <section className="mt-8 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center gap-5">

            {/* Avatar */}
            <div className="w-20 h-20 rounded-2xl bg-blue-600 text-white flex items-center justify-center text-2xl font-bold">
              {profile.fullName
                ?.split(" ")
                .filter(Boolean)
                .map((name) => name[0])
                .slice(0, 2)
                .join("")
                .toUpperCase() || "C"}
            </div>

            {/* Candidate basic details */}
            <div>
              <h2 className="text-2xl font-bold text-slate-900">
                {profile.fullName || "Candidate"}
              </h2>

              <p className="mt-1 text-blue-600 font-medium">
                {profile.professional_title ||
                  "Professional Title"}
              </p>

              <div className="flex flex-wrap gap-x-4 gap-y-2 mt-3 text-sm text-slate-500">

                {profile.location && (
                  <span>
                    📍 {profile.location}
                  </span>
                )}

                {profile.years_of_experience !== "" &&
                  profile.years_of_experience !== null && (
                    <span>
                      💼 {profile.years_of_experience} years experience
                    </span>
                  )}

              </div>
            </div>

          </div>
        </section>

        {/* Profile components */}
        <div className="mt-8 space-y-6">

          <PersonalInformation
            profile={profile}
            setProfile={setProfile}
            token={token}
            refreshProfile={getProfile}
          />

          <ProfessionalInformation
            profile={profile}
            setProfile={setProfile}
            token={token}
            refreshProfile={getProfile}
          />

          <Skills
            skills={profile.skills}
            setProfile={setProfile}
            token={token}
            refreshProfile={getProfile}
          />

          <Education
            educations={profile.educations}
            setProfile={setProfile}
            token={token}
            refreshProfile={getProfile}
          />

          <WorkExperience
            experiences={profile.experiences}
            setProfile={setProfile}
            token={token}
            refreshProfile={getProfile}
          />

        </div>
      </main>
    </div>
  );
}

export default CandidateProfile;