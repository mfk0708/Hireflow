import { Link,useNavigate } from 'react-router-dom'
import { useState } from 'react'
import axios from 'axios'
import API_URL from '../../config/api_url'

function ForgotPassword() {
  const [email,setEmail]=useState('')
  const [loading,setLoading]=useState(false)
  const navigate = useNavigate()


  const handleSubmit=async(e)=>{
    setLoading(true)
    e.preventDefault()
try{
    const response = await axios.post(` ${API_URL}/auth/forgetPassword`,
      {
        email:email
      }
    )

    console.log(response)

    navigate('/verify-otp',{
      state:{
        email
}})
  
  }
    
     catch(error){
      console.log(error?.response?.data?.detail || "Something went wrong")
     }
  }
  
 
  return (
    <div className="min-h-screen bg-slate-50">

      {/* Header */}
      <header className="w-full bg-white border-b border-slate-200">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-5">

          <Link
            to="/"
            className="text-2xl font-bold text-slate-900"
          >
            HireFlow<span className="text-blue-600">AI</span>
          </Link>

        </div>
      </header>

      {/* Main */}
      <main className="min-h-[calc(100vh-73px)] flex items-center justify-center px-4 sm:px-6 py-12">

        <div className="w-full max-w-md">

          {/* Heading */}
          <div className="text-center">

            <p className="text-sm font-semibold tracking-wider text-blue-600">
              PASSWORD RECOVERY
            </p>

            <h1 className="mt-3 text-3xl sm:text-4xl font-bold text-slate-900">
              Forgot your password?
            </h1>

            <p className="mt-4 text-slate-600 leading-relaxed">
              Don't worry. Enter your email address and we'll send you
              a verification code to reset your password.
            </p>

          </div>

          {/* Card */}
          <div className="mt-10 bg-white border border-slate-200 rounded-2xl shadow-sm p-6 sm:p-8">

            <form className="space-y-6"
            onSubmit={handleSubmit}>

              {/* Email */}
              <div>

                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Email Address
                </label>

                <input
                  type="email"
                  value={email}
                  placeholder="you@example.com"
                  onChange={(e)=>{setEmail(e.target.value)}}
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
                />

              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 text-white py-3.5 rounded-lg font-semibold hover:bg-blue-700 hover:shadow-md transition duration-300"
                
              >
                {loading?'Sending verification code':'Sent Verification Code'}
              </button>

            </form>

            {/* Back to Login */}
            <Link
              to="/login"
              className="block text-center text-sm text-blue-600 font-semibold mt-6 hover:text-blue-700"
            >
              ← Back to Sign In
            </Link>

          </div>

        </div>

      </main>

    </div>
  )
}

export default ForgotPassword