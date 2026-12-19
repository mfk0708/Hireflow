import { Link } from "react-router-dom"


function CTA() {
  return (
    <section className="py-24">

      <div className="max-w-7xl mx-auto px-6">

        <div className="bg-slate-900 rounded-3xl px-8 py-16 md:px-16 md:py-20 text-center">

          <p className="text-blue-400 font-semibold">
            READY TO GET STARTED?
          </p>

          <h2 className="text-3xl md:text-5xl font-bold text-white mt-4">
            Your Next Opportunity
            <br />
            Could Be One Click Away.
          </h2>

          <p className="text-slate-400 mt-6 max-w-2xl mx-auto leading-relaxed">
            Join HireFlow AI and discover smarter ways to find jobs,
            connect with recruiters, and manage your career journey.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4 mt-10">

            <Link to={"/register"}>
            <button className="bg-blue-600 text-white px-7 py-3 rounded-lg font-medium hover:bg-blue-500 hover:scale-105 transition duration-300">
              Get Started →
            </button>
            </Link>

            <button className="border border-slate-600 text-white px-7 py-3 rounded-lg font-medium hover:bg-slate-800 transition duration-300">
              Explore Jobs
            </button>

          </div>

        </div>

      </div>

    </section>
  )
}

export default CTA