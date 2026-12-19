import { useState } from "react";
import axios from "axios";
import {
  BriefcaseBusiness,
  Pencil,
  Save,
  X,
  DollarSign,
  FileText,
} from "lucide-react";
import API_URL from "../../../config/api_url";

function ProfessionalInformation({
  profile,
  setProfile,
  token,
  refreshProfile,
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    professional_title: profile?.professional_title || "",
    years_of_experience: profile?.years_of_experience ?? "",
    expected_salary: profile?.expected_salary ?? "",
    professional_summary: profile?.professional_summary || "",
  });

  const handleEdit = () => {
    setFormData({
      professional_title: profile?.professional_title || "",
      years_of_experience: profile?.years_of_experience ?? "",
      expected_salary: profile?.expected_salary ?? "",
      professional_summary: profile?.professional_summary || "",
    });

    setError("");
    setIsEditing(true);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSave = async () => {
    try {
      setIsSaving(true);
      setError("");

      await axios.patch(
        `${API_URL}/candidate_profile/`,
        {
          professional_title: formData.professional_title,
          years_of_experience:
            formData.years_of_experience === ""
              ? null
              : Number(formData.years_of_experience),
          expected_salary:
            formData.expected_salary === ""
              ? null
              : Number(formData.expected_salary),
          professional_summary: formData.professional_summary,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      await refreshProfile();

      setIsEditing(false);
    } catch (error) {
      console.error("Error updating professional information:", error);

      setError(
        error.response?.data?.detail ||
          "Failed to update professional information"
      );
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancel = () => {
    setFormData({
      professional_title: profile?.professional_title || "",
      years_of_experience: profile?.years_of_experience ?? "",
      expected_salary: profile?.expected_salary ?? "",
      professional_summary: profile?.professional_summary || "",
    });

    setError("");
    setIsEditing(false);
  };

  return (
    <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center">
            <BriefcaseBusiness size={20} className="text-blue-600" />
          </div>

          <div>
            <h2 className="text-xl font-semibold text-slate-900">
              Professional Information
            </h2>

            <p className="text-sm text-slate-500 mt-1">
              Tell recruiters about your professional background.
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
          <div className="flex gap-2">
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

      {error && (
        <div className="mt-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
          {error}
        </div>
      )}

      {/* Form */}
      <div className="mt-7 space-y-5">
        {/* Professional Title */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Current or Desired Role
          </label>

          <div className="relative">
            <BriefcaseBusiness
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="text"
              name="professional_title"
              value={
                isEditing
                  ? formData.professional_title
                  : profile.professional_title || ""
              }
              onChange={handleChange}
              disabled={!isEditing}
              className={`w-full pl-10 pr-4 py-3 rounded-lg border outline-none transition ${
                isEditing
                  ? "border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  : "border-slate-200 bg-slate-50 text-slate-600"
              }`}
            />
          </div>
        </div>

        {/* Years of Experience */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Years of Experience
          </label>

          <select
            name="years_of_experience"
            value={
              isEditing
                ? formData.years_of_experience
                : profile.years_of_experience ?? ""
            }
            onChange={handleChange}
            disabled={!isEditing}
            className={`w-full px-4 py-3 rounded-lg border outline-none transition ${
              isEditing
                ? "border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 bg-white"
                : "border-slate-200 bg-slate-50 text-slate-600"
            }`}
          >
            <option value="">Select experience</option>
            <option value="0">Fresher</option>
            <option value="1">1 Year</option>
            <option value="2">2 Years</option>
            <option value="3">3 Years</option>
            <option value="4">4 Years</option>
            <option value="5">5+ Years</option>
          </select>
        </div>

        {/* Expected Salary */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Expected Salary
          </label>

          <div className="relative">
            <DollarSign
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="number"
              name="expected_salary"
              placeholder="Enter expected salary"
              value={
                isEditing
                  ? formData.expected_salary
                  : profile.expected_salary ?? ""
              }
              onChange={handleChange}
              disabled={!isEditing}
              className={`w-full pl-10 pr-4 py-3 rounded-lg border outline-none transition ${
                isEditing
                  ? "border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  : "border-slate-200 bg-slate-50 text-slate-600"
              }`}
            />
          </div>
        </div>

        {/* Professional Summary */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Professional Summary
          </label>

          <div className="relative">
            <FileText
              size={18}
              className="absolute left-3 top-4 text-slate-400"
            />

            <textarea
              name="professional_summary"
              rows="6"
              value={
                isEditing
                  ? formData.professional_summary
                  : profile.professional_summary || ""
              }
              onChange={handleChange}
              disabled={!isEditing}
              className={`w-full pl-10 pr-4 py-3 rounded-lg border outline-none resize-none transition ${
                isEditing
                  ? "border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  : "border-slate-200 bg-slate-50 text-slate-600"
              }`}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProfessionalInformation;