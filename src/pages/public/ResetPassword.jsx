import { useState } from "react";
import { Link,useLocation,useNavigate } from "react-router-dom";
import axios from "axios";
import API_URL from "../../config/api_url";

function ResetPassword() {

  const [password,setPassword]=useState('')
  const [confirmPassword,setConfirmPassword]=useState('')
  const [message,setMessage]=useState('')

  const navigate = useNavigate()
  const location = useLocation()
  
  const resetToken = location?.state?.resetToken

  const handleSubmit = async(e)=>{

    e.preventDefault()
    if(password != confirmPassword){
      setMessage('Password does not match')
      return
    }

    try{
      const response = await axios.post( `${API_URL}/auth/resetPassword`,{
        token:resetToken,
        password:password
      })

      setMessage('Password reset successfully')

      setTimeout(()=>{
        navigate('/login')},
    1000)

      console.log(response.data)
    }
    catch(error){
      setMessage(
      error.response?.data?.detail || "Something went wrong"
    )
    }
  }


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
      <div className="min-h-screen flex items-center justify-center px-6">

        <div className="w-full max-w-md">

          {/* Reset Card */}
          <div className="bg-white border border-slate-200 rounded-2xl p-8 md:p-10 shadow-sm">

            <p className="text-blue-600 font-semibold text-sm tracking-wider">
              RESET PASSWORD
            </p>

            <h1 className="text-3xl font-bold text-slate-900 mt-3">
              Create a new password
            </h1>

            <p className="text-slate-600 mt-3 leading-relaxed">
              Choose a strong password to secure your HireFlow AI account.
            </p>

            <form className="mt-8"
            onSubmit={handleSubmit}>

              {/* New Password */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  New Password
                </label>

                <input
                  type="password"
                  value={password}
                  placeholder="Enter your new password"
                  onChange={(e)=>setPassword(e.target.value)}
                  className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              {/* Confirm Password */}
              <div className="mt-5">
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Confirm Password
                </label>

                <input
                  type="password"
                  placeholder="Confirm your new password"
                  value={confirmPassword}
                  onChange={(e)=>setConfirmPassword(e.target.value)}
                  className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              {message && (
  <p className="text-center text-sm text-slate-600">
    {message}
  </p>
)}

              {/* Reset Button */}
              <button
                type="submit"
                className="w-full mt-6 bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition"
              >
                Reset Password
              </button>

            </form>

            {/* Back to Login */}
            <p className="text-center text-slate-600 mt-6">
              Remember your password?{" "}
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

    </div>
  );
}

export default ResetPassword;