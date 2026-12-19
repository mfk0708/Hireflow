import Navbar from '../../components/Navbar'
import HowItWorks from '../../components/HowItWorks'
import CTA from '../../components/CTA'
import Footer from '../../components/Footer'

function Home() {
  return (
    <>
      <Navbar />

      {/* ================= HERO SECTION ================= */}
      <section className="min-h-[calc(100vh-80px)] flex items-center">
        <div className="max-w-7xl mx-auto px-6 w-full">

          <div className="grid lg:grid-cols-2 gap-16 items-center">

            {/* Left Side */}
            <div className="max-w-3xl">

              {/* AI Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-blue-600 text-sm font-medium mb-6">
                🚀 AI-Powered Hiring Platform
              </div>

              {/* Main Heading */}
              <h1 className="text-5xl md:text-6xl font-bold text-slate-900 leading-tight">
                Find Your Next
                <span className="text-blue-600"> Opportunity</span>
                <br />
                With AI.
              </h1>

              {/* Description */}
              <p className="mt-6 text-lg text-slate-600 leading-relaxed max-w-2xl">
                HireFlow AI connects talented candidates with the right
                opportunities using intelligent job matching and smarter
                hiring tools.
              </p>

              {/* Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 mt-8">

                <button className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition duration-300 hover:scale-105">
                  Find Jobs
                </button>

                <button className="border border-slate-300 text-slate-700 px-6 py-3 rounded-lg font-medium hover:bg-slate-50 transition duration-300 hover:scale-105">
                  For Recruiters
                </button>

              </div>

            </div>


            {/* ================= RIGHT SIDE - AI PREVIEW ================= */}
            <div className="relative">

              {/* Main Dashboard Card */}
              <div className="bg-white rounded-2xl shadow-xl border border-slate-200 p-6">

                {/* Header */}
                <div className="flex items-center justify-between mb-6">

                  <div>
                    <p className="text-sm text-slate-500">
                      AI Job Match
                    </p>

                    <h2 className="text-xl font-bold text-slate-900">
                      Your Top Opportunities
                    </h2>
                  </div>

                  <div className="bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-sm font-semibold">
                    Preview
                  </div>

                </div>


                {/* First Job Card */}
                <div className="border border-slate-200 rounded-xl p-4 mb-4 hover:border-blue-400 transition duration-300">

                  <div className="flex items-start justify-between">

                    <div>
                      <h3 className="font-semibold text-slate-900">
                        Frontend Developer
                      </h3>

                      <p className="text-sm text-slate-500 mt-1">
                        TechNova Solutions
                      </p>
                    </div>

                    <div className="bg-green-50 text-green-600 px-3 py-1 rounded-full text-sm font-semibold">
                      AI Match
                    </div>

                  </div>

                  <div className="flex flex-wrap gap-2 mt-4">

                    <span className="bg-slate-100 text-slate-600 px-3 py-1 rounded-full text-xs">
                      React
                    </span>

                    <span className="bg-slate-100 text-slate-600 px-3 py-1 rounded-full text-xs">
                      JavaScript
                    </span>

                    <span className="bg-slate-100 text-slate-600 px-3 py-1 rounded-full text-xs">
                      Remote
                    </span>

                  </div>

                </div>


                {/* Second Job Card */}
                <div className="border border-slate-200 rounded-xl p-4 hover:border-blue-400 transition duration-300">

                  <div className="flex items-start justify-between">

                    <div>
                      <h3 className="font-semibold text-slate-900">
                        Full Stack Developer
                      </h3>

                      <p className="text-sm text-slate-500 mt-1">
                        CloudSync
                      </p>
                    </div>

                    <div className="bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-sm font-semibold">
                      AI Match
                    </div>

                  </div>

                  <div className="flex flex-wrap gap-2 mt-4">

                    <span className="bg-slate-100 text-slate-600 px-3 py-1 rounded-full text-xs">
                      React
                    </span>

                    <span className="bg-slate-100 text-slate-600 px-3 py-1 rounded-full text-xs">
                      FastAPI
                    </span>

                    <span className="bg-slate-100 text-slate-600 px-3 py-1 rounded-full text-xs">
                      Hybrid
                    </span>

                  </div>

                </div>


                {/* Bottom Button */}
                <button className="w-full mt-6 bg-slate-900 text-white py-3 rounded-xl font-medium hover:bg-slate-800 transition duration-300">
                  Explore Opportunities →
                </button>

              </div>


              {/* Floating AI Score */}
              <div className="absolute -bottom-6 -left-6 bg-white border border-slate-200 shadow-lg rounded-xl p-4">

                <p className="text-xs text-slate-500">
                  AI Profile Score
                </p>

                <div className="flex items-center gap-2 mt-1">

                  <span className="text-2xl font-bold text-blue-600">
                    Smart
                  </span>

                  <span className="text-sm text-green-600">
                    ✨ Personalized
                  </span>

                </div>

              </div>

            </div>

          </div>

        </div>
      </section>


      {/* ================= FEATURES SECTION ================= */}
      <section className="py-24 bg-slate-50">

        <div className="max-w-7xl mx-auto px-6">

          {/* Section Heading */}
          <div className="text-center max-w-2xl mx-auto">

            <p className="text-blue-600 font-semibold">
              WHY HIREFLOW AI
            </p>

            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-3">
              Smarter Hiring Starts Here
            </h2>

            <p className="text-slate-600 mt-4 leading-relaxed">
              HireFlow AI uses intelligent tools to help candidates discover
              opportunities and recruiters find the right talent faster.
            </p>

          </div>


          {/* Feature Cards */}
          <div className="grid md:grid-cols-3 gap-6 mt-14">

            {/* Feature 1 */}
            <div className="bg-white p-8 rounded-2xl border border-slate-200 hover:shadow-lg hover:-translate-y-2 transition duration-300">

              <div className="text-3xl mb-5">
                🤖
              </div>

              <h3 className="text-xl font-semibold text-slate-900">
                AI Job Matching
              </h3>

              <p className="text-slate-600 mt-3 leading-relaxed">
                Discover job opportunities that match your skills,
                experience, and career goals.
              </p>

            </div>


            {/* Feature 2 */}
            <div className="bg-white p-8 rounded-2xl border border-slate-200 hover:shadow-lg hover:-translate-y-2 transition duration-300">

              <div className="text-3xl mb-5">
                📄
              </div>

              <h3 className="text-xl font-semibold text-slate-900">
                Smart Resume Analysis
              </h3>

              <p className="text-slate-600 mt-3 leading-relaxed">
                Analyze your resume and identify skills that can improve
                your chances of landing the right job.
              </p>

            </div>


            {/* Feature 3 */}
            <div className="bg-white p-8 rounded-2xl border border-slate-200 hover:shadow-lg hover:-translate-y-2 transition duration-300">

              <div className="text-3xl mb-5">
                ⚡
              </div>

              <h3 className="text-xl font-semibold text-slate-900">
                Faster Hiring
              </h3>

              <p className="text-slate-600 mt-3 leading-relaxed">
                Recruiters can discover qualified candidates and manage
                applications more efficiently.
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* ================= HOW IT WORKS ================= */}
      <HowItWorks />
      <CTA/>
      <Footer/>
    </>
  )
}

export default Home