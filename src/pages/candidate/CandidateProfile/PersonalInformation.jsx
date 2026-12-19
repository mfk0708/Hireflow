import { useState } from "react";
import axios from "axios";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Pencil,
  Save,
  X,
} from "lucide-react";
import API_URL from "../../../config/api_url";

function PersonalInformation({
  profile,
  setProfile,
  token,
  refreshProfile,
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    fullName: profile?.fullName || "",
    email: profile?.email || "",
    phone: profile?.phone || "",
    location: profile?.location || "",
  });

  const handleEdit = () => {
    setFormData({
      fullName: profile?.fullName || "",
      email: profile?.email || "",
      phone: profile?.phone || "",
      location: profile?.location || "",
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

      const response = await axios.patch(
        `${API_URL}/candidate_profile/`,
        {
          fullName: formData.fullName,
          email: formData.email,
          phone: formData.phone,
          location: formData.location,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      console.log("Updated profile:", response.data);

      await refreshProfile();

      setIsEditing(false);
    } catch (error) {
      console.error("Error updating personal information:", error);

      setError(
        error.response?.data?.detail ||
          "Failed to update personal information"
      );
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancel = () => {
    setFormData({
      fullName: profile?.fullName || "",
      email: profile?.email || "",
      phone: profile?.phone || "",
      location: profile?.location || "",
    });

    setError("");
    setIsEditing(false);
  };

  return (
    <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center">
            <User size={20} className="text-blue-600" />
          </div>

          <div>
            <h2 className="text-xl font-semibold text-slate-900">
              Personal Information
            </h2>

            <p className="text-sm text-slate-500 mt-1">
              Your basic contact details.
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

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-7">
        {/* Full Name */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Full Name
          </label>

          <div className="relative">
            <User
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="text"
              name="fullName"
              value={isEditing ? formData.fullName : profile.fullName || ""}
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

        {/* Email */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Email Address
          </label>

          <div className="relative">
            <Mail
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="email"
              name="email"
              value={isEditing ? formData.email : profile.email || ""}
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

        {/* Phone */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Phone Number
          </label>

          <div className="relative">
            <Phone
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="text"
              name="phone"
              value={isEditing ? formData.phone : profile.phone || ""}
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

        {/* Location */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Location
          </label>

          <div className="relative">
            <MapPin
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="text"
              name="location"
              value={isEditing ? formData.location : profile.location || ""}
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
      </div>
    </section>
  );
}

export default PersonalInformation;