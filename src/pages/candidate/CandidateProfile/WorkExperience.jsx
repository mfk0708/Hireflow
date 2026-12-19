import { useState } from "react";
import axios from "axios";
import {
  BriefcaseBusiness,
  Pencil,
  Save,
  X,
  Plus,
} from "lucide-react";

import API_URL from "../../../config/api_url";

function WorkExperience({
  experiences = [],
  setProfile,
  token,
  refreshProfile,
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");

  const [editedExperiences, setEditedExperiences] =
    useState(experiences);

  const [newExperience, setNewExperience] = useState({
    company: "",
    position: "",
    start_date: "",
    end_date: "",
    currentlyWorking: false,
    description: "",
  });

  const resetForm = () => {
    setNewExperience({
      company: "",
      position: "",
      start_date: "",
      end_date: "",
      currentlyWorking: false,
      description: "",
    });
  };

  const handleEdit = () => {
    setEditedExperiences(experiences);
    setError("");
    setIsEditing(true);
  };

  const addExperience = () => {
    if (
      !newExperience.company.trim() ||
      !newExperience.position.trim() ||
      !newExperience.start_date
    ) {
      setError(
        "Company, job title, and start date are required."
      );
      return;
    }

    const experienceItem = {
      id: Date.now(),
      company: newExperience.company.trim(),
      position: newExperience.position.trim(),
      start_date: newExperience.start_date,
      end_date: newExperience.currentlyWorking
        ? null
        : newExperience.end_date || null,
      description: newExperience.description.trim(),
    };

    setEditedExperiences((prev) => [
      ...prev,
      experienceItem,
    ]);

    setError("");
    resetForm();
  };

  const removeExperience = (id) => {
    setEditedExperiences((prev) =>
      prev.filter((experience) => experience.id !== id)
    );
  };

  const handleSave = async () => {
    setIsSaving(true);
    setError("");

    try {
      await axios.patch(
        `${API_URL}/candidate_profile/`,
        {
          experiences: editedExperiences,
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
      resetForm();
    } catch (err) {
      console.error("Error saving work experience:", err);

      setError(
        err.response?.data?.detail ||
          err.response?.data?.message ||
          "Failed to save work experience. Please try again."
      );
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancel = async () => {
    setEditedExperiences(experiences);
    resetForm();
    setError("");
    setIsEditing(false);

    await refreshProfile();
  };

  return (
    <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center">
            <BriefcaseBusiness
              size={20}
              className="text-blue-600"
            />
          </div>

          <div>
            <h2 className="text-xl font-semibold text-slate-900">
              Work Experience
            </h2>

            <p className="text-sm text-slate-500 mt-1">
              Your professional work experience.
            </p>
          </div>
        </div>

        {!isEditing ? (
          <button
            type="button"
            onClick={handleEdit}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition"
          >
            <Pencil size={16} />
            Edit
          </button>
        ) : (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCancel}
              disabled={isSaving}
              className="flex items-center gap-2 px-4 py-2 border border-slate-300 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 transition disabled:opacity-50"
            >
              <X size={16} />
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

      {/* Experience List */}
      <div className="mt-7 space-y-4">
        {editedExperiences.length === 0 && (
          <p className="text-sm text-slate-500">
            No work experience added yet.
          </p>
        )}

        {editedExperiences.map((experience, index) => (
          <div
            key={experience.id || index}
            className="border border-slate-200 rounded-xl p-5 flex justify-between gap-4"
          >
            <div>
              <h3 className="font-semibold text-slate-900">
                {experience.position}
              </h3>

              <p className="mt-1 text-sm font-medium text-blue-600">
                {experience.company}
              </p>

              <p className="mt-3 text-sm text-slate-500">
                {experience.start_date}
                {" - "}
                {experience.end_date || "Present"}
              </p>

              {experience.description && (
                <p className="mt-4 text-sm text-slate-600 leading-6">
                  {experience.description}
                </p>
              )}
            </div>

            {isEditing && (
              <button
                type="button"
                onClick={() =>
                  removeExperience(experience.id)
                }
                className="h-fit p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition"
              >
                <X size={18} />
              </button>
            )}
          </div>
        ))}
      </div>

      {/* Add Experience Form */}
      {isEditing && (
        <div className="mt-6 pt-6 border-t border-slate-200">
          <h3 className="font-semibold text-slate-900">
            Add Work Experience
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
            <input
              type="text"
              placeholder="Job title"
              value={newExperience.position}
              onChange={(e) =>
                setNewExperience({
                  ...newExperience,
                  position: e.target.value,
                })
              }
              className="px-4 py-3 rounded-lg border border-slate-300 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />

            <input
              type="text"
              placeholder="Company name"
              value={newExperience.company}
              onChange={(e) =>
                setNewExperience({
                  ...newExperience,
                  company: e.target.value,
                })
              }
              className="px-4 py-3 rounded-lg border border-slate-300 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />

            <input
              type="date"
              value={newExperience.start_date}
              onChange={(e) =>
                setNewExperience({
                  ...newExperience,
                  start_date: e.target.value,
                })
              }
              className="px-4 py-3 rounded-lg border border-slate-300 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />

            {!newExperience.currentlyWorking && (
              <input
                type="date"
                value={newExperience.end_date}
                onChange={(e) =>
                  setNewExperience({
                    ...newExperience,
                    end_date: e.target.value,
                  })
                }
                className="px-4 py-3 rounded-lg border border-slate-300 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            )}
          </div>

          <label className="flex items-center gap-3 mt-5 cursor-pointer">
            <input
              type="checkbox"
              checked={newExperience.currentlyWorking}
              onChange={(e) =>
                setNewExperience({
                  ...newExperience,
                  currentlyWorking: e.target.checked,
                })
              }
              className="h-4 w-4 accent-blue-600"
            />

            <span className="text-sm text-slate-600">
              I currently work here
            </span>
          </label>

          <textarea
            rows="4"
            placeholder="Describe your responsibilities and achievements"
            value={newExperience.description}
            onChange={(e) =>
              setNewExperience({
                ...newExperience,
                description: e.target.value,
              })
            }
            className="w-full mt-5 px-4 py-3 rounded-lg border border-slate-300 outline-none resize-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />

          <button
            type="button"
            onClick={addExperience}
            className="mt-5 flex items-center justify-center gap-2 px-5 py-3 bg-slate-900 text-white rounded-lg font-medium hover:bg-slate-800 transition"
          >
            <Plus size={18} />
            Add Experience
          </button>
        </div>
      )}
    </section>
  );
}

export default WorkExperience;