import { useState } from "react";
import axios from "axios";
import {
  GraduationCap,
  Plus,
  X,
  Pencil,
  Save,
} from "lucide-react";

import  API_URL  from "../../../config/api_url";

function Education({
  educations = [],
  setProfile,
  token,
  refreshProfile,
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");

  const [newEducation, setNewEducation] = useState({
    degree: "",
    institution: "",
    field_of_study: "",
    start_year: "",
    end_year: "",
  });

  const handleAddEducation = () => {
    if (
      !newEducation.degree.trim() ||
      !newEducation.institution.trim()
    ) {
      return;
    }

    const educationItem = {
      id: Date.now(),
      degree: newEducation.degree.trim(),
      institution: newEducation.institution.trim(),
      field_of_study: newEducation.field_of_study.trim(),
      start_year: newEducation.start_year
        ? Number(newEducation.start_year)
        : null,
      end_year: newEducation.end_year
        ? Number(newEducation.end_year)
        : null,
    };

    setProfile((prev) => ({
      ...prev,
      educations: [
        ...(prev.educations || []),
        educationItem,
      ],
    }));

    setNewEducation({
      degree: "",
      institution: "",
      field_of_study: "",
      start_year: "",
      end_year: "",
    });
  };

  const handleRemoveEducation = (id) => {
    setProfile((prev) => ({
      ...prev,
      educations: (prev.educations || []).filter(
        (item) => item.id !== id
      ),
    }));
  };

  const handleSave = async () => {
    setIsSaving(true);
    setError("");

    try {
      await axios.patch(
        `${API_URL}/candidate_profile/`,
        {
          educations,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      await refreshProfile();

      setIsEditing(false);
    } catch (err) {
      console.error("Error saving education:", err);

      setError(
        err.response?.data?.detail ||
          err.response?.data?.message ||
          "Failed to save education. Please try again."
      );
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancel = async () => {
    setIsEditing(false);
    setError("");

    setNewEducation({
      degree: "",
      institution: "",
      field_of_study: "",
      start_year: "",
      end_year: "",
    });

    // Restore the original data from the backend
    await refreshProfile();
  };

  return (
    <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center">
            <GraduationCap
              size={20}
              className="text-blue-600"
            />
          </div>

          <div>
            <h2 className="text-xl font-semibold text-slate-900">
              Education
            </h2>

            <p className="text-sm text-slate-500 mt-1">
              Your academic background.
            </p>
          </div>
        </div>

        {!isEditing ? (
          <button
            type="button"
            onClick={() => {
              setError("");
              setIsEditing(true);
            }}
            className="flex items-center gap-2 px-4 py-2 border border-slate-300 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 transition"
          >
            <Pencil size={16} />
            Edit
          </button>
        ) : (
          <div className="flex gap-2">
            <button
              type="button"
              onClick={handleCancel}
              disabled={isSaving}
              className="px-4 py-2 border border-slate-300 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 transition disabled:opacity-50"
            >
              Cancel
            </button>

            <button
              type="button"
              onClick={handleSave}
              disabled={isSaving}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition disabled:opacity-50"
            >
              <Save size={16} />
              {isSaving ? "Saving..." : "Save"}
            </button>
          </div>
        )}
      </div>

      {/* Error Message */}
      {error && (
        <div className="mt-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
          {error}
        </div>
      )}

      {/* Education List */}
      <div className="mt-7 space-y-4">
        {educations.length === 0 && (
          <p className="text-sm text-slate-500">
            No education added yet.
          </p>
        )}

        {educations.map((item, index) => (
          <div
            key={item.id || index}
            className="border border-slate-200 rounded-xl p-5 flex items-start justify-between gap-4"
          >
            <div>
              <h3 className="font-semibold text-slate-900">
                {item.degree}
              </h3>

              <p className="mt-1 text-sm font-medium text-blue-600">
                {item.institution}
              </p>

              {item.field_of_study && (
                <p className="mt-2 text-sm text-slate-600">
                  {item.field_of_study}
                </p>
              )}

              {(item.start_year || item.end_year) && (
                <p className="mt-2 text-sm text-slate-500">
                  {item.start_year || "—"} -{" "}
                  {item.end_year || "Present"}
                </p>
              )}
            </div>

            {isEditing && (
              <button
                type="button"
                onClick={() =>
                  handleRemoveEducation(item.id)
                }
                className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition"
              >
                <X size={18} />
              </button>
            )}
          </div>
        ))}
      </div>

      {/* Add Education */}
      {isEditing && (
        <div className="mt-6 pt-6 border-t border-slate-200">
          <h3 className="font-semibold text-slate-900">
            Add Education
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
            <input
              type="text"
              placeholder="Degree or qualification"
              value={newEducation.degree}
              onChange={(e) =>
                setNewEducation({
                  ...newEducation,
                  degree: e.target.value,
                })
              }
              className="px-4 py-3 rounded-lg border border-slate-300 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />

            <input
              type="text"
              placeholder="Institution or university"
              value={newEducation.institution}
              onChange={(e) =>
                setNewEducation({
                  ...newEducation,
                  institution: e.target.value,
                })
              }
              className="px-4 py-3 rounded-lg border border-slate-300 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />

            <input
              type="text"
              placeholder="Field of study"
              value={newEducation.field_of_study}
              onChange={(e) =>
                setNewEducation({
                  ...newEducation,
                  field_of_study: e.target.value,
                })
              }
              className="px-4 py-3 rounded-lg border border-slate-300 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />

            <input
              type="number"
              placeholder="Start year"
              value={newEducation.start_year}
              onChange={(e) =>
                setNewEducation({
                  ...newEducation,
                  start_year: e.target.value,
                })
              }
              className="px-4 py-3 rounded-lg border border-slate-300 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />

            <input
              type="number"
              placeholder="End year"
              value={newEducation.end_year}
              onChange={(e) =>
                setNewEducation({
                  ...newEducation,
                  end_year: e.target.value,
                })
              }
              className="px-4 py-3 rounded-lg border border-slate-300 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <button
            type="button"
            onClick={handleAddEducation}
            className="mt-5 flex items-center justify-center gap-2 px-5 py-3 bg-slate-900 text-white rounded-lg font-medium hover:bg-slate-800 transition"
          >
            <Plus size={18} />
            Add Education
          </button>
        </div>
      )}
    </section>
  );
}

export default Education;