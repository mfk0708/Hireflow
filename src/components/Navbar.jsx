import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav className="flex items-center justify-between px-8 py-5">
      
      <Link
        to="/"
        className="text-2xl font-bold text-blue-600"
      >
        HireFlow AI
      </Link>

      <div className="flex items-center gap-8">
        <Link
          to="/"
          className="text-gray-600 hover:text-blue-600"
        >
          Home
        </Link>

        <Link
          to="/jobs"
          className="text-gray-600 hover:text-blue-600"
        >
          Find Jobs
        </Link>

        <Link
          to="/login"
          className="text-gray-600 hover:text-blue-600"
        >
          Login
        </Link>

        <Link
          to="/register"
          className="rounded-lg bg-blue-600 px-5 py-2.5 font-medium text-white hover:bg-blue-700"
        >
          Get Started
        </Link>
      </div>

    </nav>
  )
}

export default Navbar