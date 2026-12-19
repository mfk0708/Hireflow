import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import BackToDashboard from "../../components/BackToDashboard";

function EditJob() {
  const navigate = useNavigate();
  const { id } = useParams();

  // Temporary UI data
  const jobs = {
    1: {
      title: "Frontend Developer",
      location: "Dubai, UAE",
      type: "Full Time",
      experience: "1-3 Years",
      salary: "AED 10,000 - AED 15,000",
      description:
        "We are looking for a skilled Frontend Developer to join our team and build modern, responsive web applications.",
      requirements:
        "Strong knowledge of React\nGood understanding of JavaScript\nExperience with Tailwind CSS\nKnowledge of responsive web design",
      skills: "React, JavaScript, Tailwind CSS, HTML, CSS",
    },

    2: {
      title: "Backend Developer",
      location: "Abu Dhabi, UAE",
      type: "Full Time",
      experience: "3-5 Years",
      salary: "AED 12,000 - AED 18,000",
      description:
        "We are looking for a Backend Developer to build and maintain scalable APIs and backend systems.",
      requirements:
        "Experience with Python or Node.js\nKnowledge of REST APIs\nExperience with databases\nUnderstanding of backend architecture",
      skills: "Python, FastAPI, MongoDB, REST API",
    },

    3: {
      title: "UI/UX Designer",
      location: "Dubai, UAE",
      type: "Contract",
      experience: "1-3 Years",
      salary: "AED 8,000 - AED 12,000",
      description:
        "We are looking for a creative UI/UX Designer to design intuitive and visually appealing digital experiences.",
      requirements:
        "Experience with Figma\nStrong understanding of UI principles\nExperience creating user flows\nGood visual design skills",
      skills: "Figma, UI Design, UX Research, Prototyping",
    },
  };

  const job = jobs[id];

  const [formData, setFormData] = useState(
    job || {
      title: "",
      location: "",
      type: "",
      experience: "",
      salary: "",
      description: "",
      requirements: "",
      skills: "",
    }
  );

  if (!job) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
        <BackToDashboard/>
        <div className="text-center">
          <h1 className="text-2xl font-bold text-slate-900">
            Job not found
          </h1>

          <button
            onClick={() => navigate("/recruiter/my-jobs")}
            className="mt-5 text-sm font-semibold text-blue-600 hover:text-blue-700"
          >
            Back to My Jobs
          </button>
        </div>
      </div>
    );
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // UI only for now
    console.log("Updated job:", formData);

    navigate(`/recruiter/jobs/${id}`);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-20 max-w-5xl items-center px-4 sm:px-6 lg:px-8">
          <button
            onClick={() => navigate(`/recruiter/jobs/${id}`)}
            className="flex items-center gap-2 text-sm font-semibold text-slate-600 transition hover:text-blue-600"
          >
            <ArrowLeft size={19} />
            Back to Job Details
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
        {/* Heading */}
        <div>
          <p className="text-sm font-semibold tracking-wider text-blue-600">
            EDIT JOB
          </p>

          <h1 className="mt-2 text-3xl font-bold text-slate-900">
            Update job details
          </h1>

          <p className="mt-3 text-slate-600">
            Make changes to your job posting.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
        >
          <div className="space-y-6">

            {/* Job Title */}
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Job Title
              </label>

              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            {/* Location */}
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Location
              </label>

              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            {/* Type + Experience */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Job Type
                </label>

                <select
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                >
                  <option value="Full Time">Full Time</option>
                  <option value="Part Time">Part Time</option>
                  <option value="Contract">Contract</option>
                  <option value="Internship">Internship</option>
                  <option value="Remote">Remote</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Experience Required
                </label>

                <select
                  name="experience"
                  value={formData.experience}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                >
                  <option value="Entry Level">Entry Level</option>
                  <option value="1-3 Years">1-3 Years</option>
                  <option value="3-5 Years">3-5 Years</option>
                  <option value="5+ Years">5+ Years</option>
                </select>
              </div>

            </div>

            {/* Salary */}
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Salary Range
              </label>

              <input
                type="text"
                name="salary"
                value={formData.salary}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            {/* Description */}
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Job Description
              </label>

              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows="6"
                required
                className="w-full resize-none rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            {/* Requirements */}
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Requirements
              </label>

              <textarea
                name="requirements"
                value={formData.requirements}
                onChange={handleChange}
                rows="6"
                required
                className="w-full resize-none rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />

              <p className="mt-2 text-xs text-slate-500">
                Add each requirement on a new line.
              </p>
            </div>

            {/* Skills */}
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Required Skills
              </label>

              <input
                type="text"
                name="skills"
                value={formData.skills}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />

              <p className="mt-2 text-xs text-slate-500">
                Separate skills with commas.
              </p>
            </div>

          </div>

          {/* Actions */}
          <div className="mt-8 flex flex-col-reverse gap-3 border-t border-slate-200 pt-6 sm:flex-row sm:justify-end">

            <button
              type="button"
              onClick={() => navigate(`/recruiter/jobs/${id}`)}
              className="rounded-lg border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              Save Changes
            </button>

          </div>
        </form>
      </main>
    </div>
  );
}

export default EditJob;