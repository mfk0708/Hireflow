import { useState } from "react";
import { Building2, Pencil, Save, Globe, MapPin, Users } from "lucide-react";
import BackToDashboard from "../../components/BackToDashboard";

function CompanyProfile() {
  const [isEditing, setIsEditing] = useState(false);

  const [company, setCompany] = useState({
    name: "TechNova Solutions",
    industry: "Information Technology",
    size: "51-200 employees",
    location: "Dubai, UAE",
    website: "www.technovasolutions.com",
    about:
      "TechNova Solutions is a technology company focused on building innovative digital products and scalable software solutions for businesses.",
  });

  const handleChange = (e) => {
    setCompany({
      ...company,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = () => {
    console.log("Updated company:", company);
    setIsEditing(false);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
        <BackToDashboard/>
        
        {/* Header */}
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-start">
          <div>
            <p className="text-sm font-semibold tracking-wider text-blue-600">
              COMPANY
            </p>

            <h1 className="mt-2 text-3xl font-bold text-slate-900">
              Company Profile
            </h1>

            <p className="mt-3 text-slate-600">
              Manage your company information and how candidates see your organization.
            </p>
          </div>

          {!isEditing ? (
            <button
              onClick={() => setIsEditing(true)}
              className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              <Pencil size={17} />
              Edit Profile
            </button>
          ) : (
            <button
              onClick={handleSave}
              className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              <Save size={17} />
              Save Changes
            </button>
          )}
        </div>

        {/* Company Header Card */}
        <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
            
            {/* Logo */}
            <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
              <Building2 size={36} />
            </div>

            <div>
              <h2 className="text-2xl font-bold text-slate-900">
                {company.name}
              </h2>

              <p className="mt-2 text-slate-500">
                {company.industry}
              </p>
            </div>

          </div>
        </section>

        {/* Company Information */}
        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
          <h2 className="text-xl font-bold text-slate-900">
            Company Information
          </h2>

          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">

            {/* Company Name */}
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Company Name
              </label>

              {isEditing ? (
                <input
                  type="text"
                  name="name"
                  value={company.name}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              ) : (
                <p className="rounded-lg bg-slate-50 px-4 py-3 text-slate-700">
                  {company.name}
                </p>
              )}
            </div>

            {/* Industry */}
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Industry
              </label>

              {isEditing ? (
                <input
                  type="text"
                  name="industry"
                  value={company.industry}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              ) : (
                <p className="rounded-lg bg-slate-50 px-4 py-3 text-slate-700">
                  {company.industry}
                </p>
              )}
            </div>

            {/* Company Size */}
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Company Size
              </label>

              {isEditing ? (
                <select
                  name="size"
                  value={company.size}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                >
                  <option>1-10 employees</option>
                  <option>11-50 employees</option>
                  <option>51-200 employees</option>
                  <option>201-500 employees</option>
                  <option>501-1000 employees</option>
                  <option>1000+ employees</option>
                </select>
              ) : (
                <p className="flex items-center gap-2 rounded-lg bg-slate-50 px-4 py-3 text-slate-700">
                  <Users size={17} className="text-slate-400" />
                  {company.size}
                </p>
              )}
            </div>

            {/* Location */}
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Location
              </label>

              {isEditing ? (
                <input
                  type="text"
                  name="location"
                  value={company.location}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              ) : (
                <p className="flex items-center gap-2 rounded-lg bg-slate-50 px-4 py-3 text-slate-700">
                  <MapPin size={17} className="text-slate-400" />
                  {company.location}
                </p>
              )}
            </div>

            {/* Website */}
            <div className="sm:col-span-2">
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Website
              </label>

              {isEditing ? (
                <input
                  type="text"
                  name="website"
                  value={company.website}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              ) : (
                <p className="flex items-center gap-2 rounded-lg bg-slate-50 px-4 py-3 text-slate-700">
                  <Globe size={17} className="text-slate-400" />
                  {company.website}
                </p>
              )}
            </div>

          </div>
        </section>

        {/* About Company */}
        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
          <h2 className="text-xl font-bold text-slate-900">
            About Company
          </h2>

          <div className="mt-5">
            {isEditing ? (
              <textarea
                name="about"
                value={company.about}
                onChange={handleChange}
                rows="6"
                className="w-full resize-none rounded-lg border border-slate-300 px-4 py-3 leading-7 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            ) : (
              <p className="leading-7 text-slate-600">
                {company.about}
              </p>
            )}
          </div>
        </section>

        {/* Cancel button while editing */}
        {isEditing && (
          <div className="mt-6 flex justify-end">
            <button
              onClick={() => setIsEditing(false)}
              className="rounded-lg border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
            >
              Cancel
            </button>
          </div>
        )}

      </main>
    </div>
  );
}

export default CompanyProfile;