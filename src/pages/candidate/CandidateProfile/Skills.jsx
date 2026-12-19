import { useState } from "react";
import axios from "axios";
import { Code2, Plus, X, Pencil, Save } from "lucide-react";
import API_URL from "../../../config/api_url";

function Skills({
  skills = [],
  setProfile,
  token,
  refreshProfile,
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [newSkill, setNewSkill] = useState("");
  const [tempSkills, setTempSkills] = useState([]);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");

  const handleEdit = () => {
    setTempSkills([...skills]);
    setNewSkill("");
    setError("");
    setIsEditing(true);
  };

  const handleAddSkill = () => {
    const trimmedSkill = newSkill.trim();

    if (!trimmedSkill) return;

    const alreadyExists = tempSkills.some(
      (skill) =>
        skill.toLowerCase() === trimmedSkill.toLowerCase()
    );

    if (alreadyExists) {
      setNewSkill("");
      return;
    }

    setTempSkills((prev) => [...prev, trimmedSkill]);
    setNewSkill("");
  };

  const handleRemoveSkill = (skillToRemove) => {
    setTempSkills((prev) =>
      prev.filter((skill) => skill !== skillToRemove)
    );
  };

  const handleSave = async () => {
    try {
      setIsSaving(true);
      setError("");

      await axios.patch(
        `${API_URL}/candidate_profile/`,
        {
          skills: tempSkills,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      await refreshProfile();

      setIsEditing(false);
      setNewSkill("");
    } catch (error) {
      console.error("Error updating skills:", error);

      setError(
        error.response?.data?.detail ||
          "Failed to update skills"
      );
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancel = () => {
    setTempSkills([]);
    setNewSkill("");
    setError("");
    setIsEditing(false);
  };

  const displayedSkills = isEditing ? tempSkills : skills;

  return (
    <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center">
            <Code2 size={20} className="text-blue-600" />
          </div>

          <div>
            <h2 className="text-xl font-semibold text-slate-900">
              Skills
            </h2>

            <p className="text-sm text-slate-500 mt-1">
              Add the skills you want recruiters to see.
            </p>
          </div>
        </div>

        {!isEditing ? (
          <button
            type="button"
            onClick={handleEdit}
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

      {/* Error */}
      {error && (
        <div className="mt-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
          {error}
        </div>
      )}

      {/* Skills List */}
      <div className="flex flex-wrap gap-3 mt-7">
        {displayedSkills.length === 0 && (
          <p className="text-sm text-slate-500">
            No skills added yet.
          </p>
        )}

        {displayedSkills.map((skill, index) => (
          <span
            key={`${skill}-${index}`}
            className="flex items-center gap-2 px-3.5 py-2 bg-blue-50 text-blue-700 rounded-lg text-sm font-medium"
          >
            {skill}

            {isEditing && (
              <button
                type="button"
                onClick={() => handleRemoveSkill(skill)}
                className="hover:text-red-600 transition"
              >
                <X size={15} />
              </button>
            )}
          </span>
        ))}
      </div>

      {/* Add Skill */}
      {isEditing && (
        <div className="flex flex-col sm:flex-row gap-3 mt-6 pt-6 border-t border-slate-200">
          <input
            type="text"
            value={newSkill}
            onChange={(e) => setNewSkill(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                handleAddSkill();
              }
            }}
            placeholder="Add a skill"
            className="flex-1 px-4 py-3 rounded-lg border border-slate-300 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />

          <button
            type="button"
            onClick={handleAddSkill}
            className="flex items-center justify-center gap-2 px-5 py-3 bg-slate-900 text-white rounded-lg font-medium hover:bg-slate-800 transition"
          >
            <Plus size={18} />
            Add Skill
          </button>
        </div>
      )}
    </section>
  );
}

export default Skills;