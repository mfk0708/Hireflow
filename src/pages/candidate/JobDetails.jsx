import {
  ArrowLeft,
  Bookmark,
  BriefcaseBusiness,
  MapPin,
  Clock3,
  Building2,
  DollarSign,
  CalendarDays,
  Share2,
  CheckCircle2,
  ExternalLink,
} from "lucide-react";

import { useState,useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import BackToDashboard from "../../components/BackToDashboard";
import API_URL from "../../config/api_url";
import axios from "axios";


function JobDetails() {
  const { id } = useParams();
  const token = localStorage.getItem("access_token")||sessionStorage.getItem("access_token")

  const [saved, setSaved] = useState(false);
  const [shareMessage, setShareMessage] = useState("");
  const [applied,setApplied]=useState(false)

 const [job, setJob] = useState(null);
const [loading, setLoading] = useState(true);
const [error, setError] = useState("");

const fetchJob = async () => {
  try {
    setLoading(true);
    setError("");

    const response = await axios.get(`${API_URL}/jobs/${id}`,{
      headers:{
        Authorization:`Bearer ${token}`
      }
    });

    setJob(response.data);
  } catch (error) {
    setError("Unable to load job details.");
  } finally {
    setLoading(false);
  }
};

const getSavedJob = async () => {
  try {
    const response = await axios.get(`${API_URL}/saved-jobs/`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const isSaved = response.data.some(
      (job) => job.id === Number(id)
    );

    setSaved(isSaved);

  } catch (error) {
    console.error(
      "Error checking saved job:",
      error.response?.data || error
    );
  }
};

const checkApplication = async() =>{
  try{
    const response = await axios.get(`${API_URL}/applications`,{
      headers:{
        Authorization:`Bearer ${token}`
      }
    }
    )
    const hasApplied = response.data.some((application)=>{
     return application.job_id === Number(id)
    })
    setApplied(hasApplied)
  }
  catch(error){
    console.log(error)
  }
}

const handleSave = async () => {
  try {

    if (saved) {

      await axios.delete(`${API_URL}/saved-jobs/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setSaved(false);

    } else {

      await axios.post(
        `${API_URL}/saved-jobs/${id}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setSaved(true);
    }

  } catch (error) {
    console.error(
      "Error saving job:",
      error.response?.data || error
    );
  }
};


useEffect(() => {
  fetchJob();
  getSavedJob();
}, [id]);

useEffect(() => {
  fetchJob();
  getSavedJob();
  checkApplication();
}, [id]);


const handleShare = async () => {
  const shareData = {
    title: `${job.title} at ${job.company}`,
    text: `Check out this job opportunity: ${job.role} at ${job.company}`,
    url: window.location.href,
  };

  try {
    if (navigator.share) {
      await navigator.share(shareData);
    } else {
      await navigator.clipboard.writeText(window.location.href);

      setShareMessage("Job link copied!");

      setTimeout(() => {
        setShareMessage("");
      }, 2500);
    }
  } catch (error) {
    if (error.name !== "AbortError") {
      console.error("Error sharing:", error);
    }
  }
};
  if (!job) {
    return (
      
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        {shareMessage && (
  <div className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-medium text-white shadow-xl">
    {shareMessage}
  </div>
)}
           <BackToDashboard/>
        <div className="text-center">
          <h1 className="text-2xl font-bold text-slate-900">
            Job not found
          </h1>

          <p className="mt-2 text-slate-500">
            The job you are looking for does not exist.
          </p>

          <Link
            to="/candidate/findjobs"
            className="inline-flex mt-6 px-5 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            Back to Jobs
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
         <BackToDashboard/>

      {/* Header */}
      <header className="bg-white border-b border-slate-200">

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">

          <Link
            to="/candidate/findjobs"
            className="flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-blue-600 transition"
          >
            <ArrowLeft size={19} />
            Back to jobs
          </Link>

          <div className="flex items-center gap-2">

           <button
  onClick={handleShare}
  className="p-2.5 rounded-lg border border-slate-200 text-slate-500 transition hover:bg-slate-50 hover:text-blue-600"
  aria-label="Share job"
>
  <Share2 size={19} />
</button>

            <button
              onClick={handleSave}
              className={`p-2.5 rounded-lg border transition ${
                saved
                  ? "border-blue-200 bg-blue-50 text-blue-600"
                  : "border-slate-200 text-slate-500 hover:bg-slate-50"
              }`}
            >
              <Bookmark
                size={19}
                fill={saved ? "currentColor" : "none"}
              />
            </button>

          </div>

        </div>

      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-10">

        {/* Job Hero */}
        <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">

          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">

            <div className="flex gap-4 sm:gap-5">

              <div className="w-14 h-14 sm:w-16 sm:h-16 shrink-0 rounded-xl bg-blue-50 flex items-center justify-center">
                <BriefcaseBusiness
                  size={28}
                  className="text-blue-600"
                />
              </div>

              <div>

                <p className="text-sm font-medium text-blue-600">
                  {job.company}
                </p>

                <h1 className="mt-1 text-2xl sm:text-3xl font-bold text-slate-900">
                  {job.title}
                </h1>

                <div className="flex flex-wrap gap-2 mt-4">

                  <span className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 rounded-lg text-sm text-slate-600">
                    <MapPin size={15} />
                    {job.location}
                  </span>

                  <span className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 rounded-lg text-sm text-slate-600">
                    <BriefcaseBusiness size={15} />
                    {job.job_type}
                  </span>

                  <span className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 rounded-lg text-sm text-slate-600">
                    <Clock3 size={15} />
                    {job.experience}
                  </span>

                </div>

              </div>

            </div>

            <div className="md:text-right">

              <p className="text-sm text-slate-500">
                Posted {job.created_at}
              </p>

              <p className="mt-2 text-lg font-semibold text-slate-900">
                {job.salary}
              </p>

            </div>

          </div>

          <div className="mt-7 pt-6 border-t border-slate-100 flex flex-col sm:flex-row gap-3">

     {applied?(<button
    disabled
    className="w-full sm:w-auto px-7 py-3 rounded-lg font-semibold text-center bg-green-100 text-green-700 cursor-not-allowed"
  >
    Applied
  </button>
):(<Link
  to={`/candidate/jobs/${job.id}/apply`}
  className="w-full sm:w-auto px-7 py-3 rounded-lg font-semibold text-center bg-blue-600 text-white hover:bg-blue-700 transition"
>
  Apply Now
</Link>)}
            <button
              onClick={handleSave}
              className="w-full sm:w-auto px-6 py-3 rounded-lg border border-slate-300 text-slate-700 font-semibold hover:bg-slate-50 transition"
            >
              {saved ? "Saved" : "Save Job"}
            </button>

          </div>

        </section>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 mt-8">

          <div className="lg:col-span-2 space-y-6">

            {/* About */}
            <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-7">

              <h2 className="text-xl font-semibold text-slate-900">
                About the role
              </h2>

              <div className="mt-4 space-y-4 text-slate-600 leading-7">

                <p>{job.desc}</p>

              </div>

            </section>

            {/* Responsibilities */}
            <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-7">

              <h2 className="text-xl font-semibold text-slate-900">
                Responsibilities
              </h2>

              <ul className="mt-5 space-y-4">

                {job.responsibilities?.map((item) => (

                  <li
                    key={item}
                    className="flex gap-3 text-slate-600 leading-6"
                  >

                    <CheckCircle2
                      size={20}
                      className="shrink-0 text-blue-600 mt-0.5"
                    />

                    {item}

                  </li>

                ))}

              </ul>

            </section>

            {/* Requirements */}
            <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-7">

              <h2 className="text-xl font-semibold text-slate-900">
                Requirements
              </h2>

              <ul className="mt-5 space-y-4">

                {job.requirements?.map((item) => (

                  <li
                    key={item}
                    className="flex gap-3 text-slate-600 leading-6"
                  >

                    <span className="mt-2 w-2 h-2 shrink-0 rounded-full bg-blue-600" />

                    {item}

                  </li>

                ))}

              </ul>

            </section>

            {/* Skills */}
            <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-7">

              <h2 className="text-xl font-semibold text-slate-900">
                Skills
              </h2>

              <div className="flex flex-wrap gap-3 mt-5">

                {job.skills?.map((skill) => (

                  <span
                    key={skill}
                    className="px-3.5 py-2 bg-blue-50 text-blue-700 rounded-lg text-sm font-medium"
                  >
                    {skill}
                  </span>

                ))}

              </div>

            </section>

          </div>

          {/* Right Sidebar */}
          <aside className="space-y-6">

            {/* Job Overview */}
            <section className="bg-white border border-slate-200 rounded-xl p-6">

              <h2 className="font-semibold text-slate-900 text-lg">
                Job overview
              </h2>

              <div className="mt-6 space-y-5">

                <div className="flex gap-3">

                  <Building2
                    size={20}
                    className="text-blue-600 shrink-0"
                  />

                  <div>

                    <p className="text-xs text-slate-500">
                      Company
                    </p>

                    <p className="mt-1 text-sm font-medium text-slate-900">
                      {job.company}
                    </p>

                  </div>

                </div>

                <div className="flex gap-3">

                  <MapPin
                    size={20}
                    className="text-blue-600 shrink-0"
                  />

                  <div>

                    <p className="text-xs text-slate-500">
                      Location
                    </p>

                    <p className="mt-1 text-sm font-medium text-slate-900">
                      {job.location}
                    </p>

                  </div>

                </div>

                <div className="flex gap-3">

                  <DollarSign
                    size={20}
                    className="text-blue-600 shrink-0"
                  />

                  <div>

                    <p className="text-xs text-slate-500">
                      Salary
                    </p>

                    <p className="mt-1 text-sm font-medium text-slate-900">
                      {job.salary}
                    </p>

                  </div>

                </div>

                <div className="flex gap-3">

                  <CalendarDays
                    size={20}
                    className="text-blue-600 shrink-0"
                  />

                  <div>

                    <p className="text-xs text-slate-500">
                      Date posted
                    </p>

                    <p className="mt-1 text-sm font-medium text-slate-900">
                      {job.posted}
                    </p>

                  </div>

                </div>

              </div>

            </section>

            {/* Company Card */}
            <section className="bg-white border border-slate-200 rounded-xl p-6">

              <div className="flex items-center gap-3">

                <div className="w-11 h-11 rounded-lg bg-blue-50 flex items-center justify-center">

                  <Building2
                    size={21}
                    className="text-blue-600"
                  />

                </div>

                <div>

                  <h2 className="font-semibold text-slate-900">
                    {job.company}
                  </h2>

                  <p className="text-xs text-slate-500 mt-1">
                    {job.industry}
                  </p>

                </div>

              </div>

              <p className="mt-5 text-sm leading-6 text-slate-600">
                A growing company focused on building innovative products
                and creating meaningful opportunities for talented
                professionals.
              </p>

              <button className="mt-5 flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700">

                View company profile

                <ExternalLink size={16} />

              </button>

            </section>

          </aside>

        </div>

      </main>

    </div>
  );
}

export default JobDetails;