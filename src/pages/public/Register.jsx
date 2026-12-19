import { Link } from "react-router-dom";

function Register() {
  return (
    <div className="min-h-screen bg-slate-50 relative">

      {/* Logo */}
      <Link
        to="/"
        className="absolute top-8 left-8 text-2xl font-bold text-slate-900"
      >
        HireFlow<span className="text-blue-600">AI</span>
      </Link>

      {/* Main Content */}
      <div className="min-h-screen flex items-center justify-center px-6 py-20">

        <div className="w-full max-w-5xl">

          {/* Heading */}
          <div className="text-center">
            <p className="text-blue-600 font-semibold text-sm tracking-wider">
              GET STARTED
            </p>

            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mt-4">
              Join HireFlow AI
            </h1>

            <p className="text-slate-600 text-lg mt-4">
              Choose how you want to use HireFlow AI.
            </p>
          </div>

          {/* Cards */}
          <div className="grid md:grid-cols-2 gap-6 mt-14">

            {/* Candidate */}
            <Link
              to="/register/candidate"
              className="bg-white border border-slate-200 rounded-2xl p-9 hover:border-blue-400 hover:shadow-lg transition duration-300"
            >
              <div className="w-16 h-16 flex items-center justify-center bg-blue-50 rounded-2xl text-3xl">
                👤
              </div>

              <h2 className="text-2xl font-bold text-slate-900 mt-8">
                I'm a Candidate
              </h2>

              <p className="text-slate-600 leading-relaxed mt-4">
                Create your profile, discover opportunities, and get
                AI-powered job matches based on your skills.
              </p>

              <p className="text-blue-600 font-medium mt-8">
                Find your next opportunity →
              </p>
            </Link>

            {/* Recruiter */}
            <Link
              to="/register/recruiter"
              className="bg-white border border-slate-200 rounded-2xl p-9 hover:border-blue-400 hover:shadow-lg transition duration-300"
            >
              <div className="w-16 h-16 flex items-center justify-center bg-blue-50 rounded-2xl text-3xl">
                🏢
              </div>

              <h2 className="text-2xl font-bold text-slate-900 mt-8">
                I'm a Recruiter
              </h2>

              <p className="text-slate-600 leading-relaxed mt-4">
                Post job opportunities, manage applications, and discover
                qualified candidates faster.
              </p>

              <p className="text-blue-600 font-medium mt-8">
                Start hiring smarter →
              </p>
            </Link>

          </div>

          {/* Login */}
          <p className="text-center text-slate-600 mt-12">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-blue-600 font-medium hover:underline"
            >
              Sign in
            </Link>
          </p>

        </div>
      </div>
    </div>
  );
}

export default Register;