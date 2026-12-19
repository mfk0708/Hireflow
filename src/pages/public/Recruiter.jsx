import { Link } from 'react-router-dom'

function RecruiterRegister() {
  return (
    <div className="min-h-screen bg-slate-50">

      {/* Header */}
      <header className="w-full bg-white border-b border-slate-200">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-5 flex items-center justify-between">

          <Link
            to="/"
            className="text-2xl font-bold text-slate-900"
          >
            HireFlow<span className="text-blue-600">AI</span>
          </Link>

          <p className="text-sm text-slate-600">
            Already have an account?{' '}
            <Link
              to="/login"
              className="text-blue-600 font-semibold hover:text-blue-700"
            >
              Sign in
            </Link>
          </p>

        </div>
      </header>

      {/* Main Content */}
      <main className="w-full max-w-2xl mx-auto px-4 sm:px-6 py-12">

        {/* Heading */}
        <div className="text-center">

          <p className="text-sm font-semibold tracking-wider text-blue-600">
            RECRUITER ACCOUNT
          </p>

          <h1 className="mt-3 text-3xl sm:text-4xl font-bold text-slate-900">
            Start hiring smarter
          </h1>

          <p className="mt-4 text-slate-600 leading-relaxed">
            Create your recruiter account and start finding the right
            candidates for your team.
          </p>

        </div>

        {/* Form Card */}
        <div className="mt-10 bg-white border border-slate-200 rounded-2xl shadow-sm p-6 sm:p-8">

          <form className="space-y-6">

            {/* Full Name */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Full Name
              </label>

              <input
                type="text"
                placeholder="Enter your full name"
                className="w-full px-4 py-3 rounded-lg border border-slate-300 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
              />
            </div>

            {/* Company Name */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Company Name
              </label>

              <input
                type="text"
                placeholder="Enter your company name"
                className="w-full px-4 py-3 rounded-lg border border-slate-300 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Work Email Address
              </label>

              <input
                type="email"
                placeholder="you@company.com"
                className="w-full px-4 py-3 rounded-lg border border-slate-300 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Password
              </label>

              <input
                type="password"
                placeholder="Create a secure password"
                className="w-full px-4 py-3 rounded-lg border border-slate-300 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
              />

              <p className="mt-2 text-xs text-slate-500">
                Use at least 8 characters.
              </p>
            </div>

            {/* Company Location */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Company Location
              </label>

              <input
                type="text"
                placeholder="City, Country"
                className="w-full px-4 py-3 rounded-lg border border-slate-300 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
              />
            </div>

            {/* Terms */}
            <label className="flex items-start gap-3 cursor-pointer">

              <input
                type="checkbox"
                className="mt-1 h-4 w-4 accent-blue-600"
              />

              <span className="text-sm text-slate-600">
                I agree to the{' '}
                <span className="text-blue-600">
                  Terms of Service
                </span>{' '}
                and{' '}
                <span className="text-blue-600">
                  Privacy Policy
                </span>.
              </span>

            </label>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3.5 rounded-lg font-semibold hover:bg-blue-700 transition duration-300"
            >
              Create Recruiter Account
            </button>

          </form>

        </div>

        {/* Switch Account Type */}
        <p className="text-center text-sm text-slate-600 mt-8">

          Looking for a job?{' '}

          <Link
            to="/register/candidate"
            className="text-blue-600 font-semibold hover:text-blue-700"
          >
            Create a candidate account
          </Link>

        </p>

      </main>

    </div>
  )
}

export default RecruiterRegister