function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">

      <div className="max-w-7xl mx-auto px-6 py-16">

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div>

            <h2 className="text-2xl font-bold text-white">
              HireFlow <span className="text-blue-500">AI</span>
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              Connecting talented candidates with the right opportunities
              through smarter hiring and AI-powered tools.
            </p>

          </div>


          {/* Platform */}
          <div>

            <h3 className="text-white font-semibold mb-4">
              Platform
            </h3>

            <div className="flex flex-col gap-3 text-sm">

              <a
                href="#"
                className="hover:text-white transition"
              >
                Find Jobs
              </a>

              <a
                href="#"
                className="hover:text-white transition"
              >
                For Recruiters
              </a>

              <a
                href="#"
                className="hover:text-white transition"
              >
                AI Job Matching
              </a>

            </div>

          </div>


          {/* Company */}
          <div>

            <h3 className="text-white font-semibold mb-4">
              Company
            </h3>

            <div className="flex flex-col gap-3 text-sm">

              <a
                href="#"
                className="hover:text-white transition"
              >
                About Us
              </a>

              <a
                href="#"
                className="hover:text-white transition"
              >
                Contact
              </a>

              <a
                href="#"
                className="hover:text-white transition"
              >
                Privacy Policy
              </a>

            </div>

          </div>


          {/* CTA */}
          <div>

            <h3 className="text-white font-semibold mb-4">
              Ready to Get Started?
            </h3>

            <p className="text-sm text-slate-400 leading-relaxed">
              Discover better opportunities or find the right talent today.
            </p>

            <button className="mt-5 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg text-sm font-medium transition duration-300 hover:scale-105">
              Get Started
            </button>

          </div>

        </div>


        {/* Bottom Footer */}

        <div className="border-t border-slate-700 mt-12 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">

          <p className="text-sm text-slate-400">
            © 2026 HireFlow AI. All rights reserved.
          </p>

          <p className="text-sm text-slate-500">
            Built for smarter hiring.
          </p>

        </div>

      </div>

    </footer>
  )
}

export default Footer