import { Link, useNavigate,useLocation } from 'react-router-dom'
import { useState } from 'react'
import axios from 'axios'
import API_URL from '../../config/api_url'

function VerifyOtp() {
  const [otp, setOtp] = useState('')
  const [message, setMessage] = useState('')

  const navigate = useNavigate()
  const location = useLocation()

  const email = location.state?.email

  const handleSubmit = async (e) => {
    e.preventDefault()
try{
    const response = await axios.post(`${API_URL}/auth/verifyotp`,{
        email:email,
        otp:otp
    })
    setMessage('Otp verified successfully')

    navigate('/reset-password',{
        state:{
            resetToken:response.data.reset_token
        }
    }
    )
    }
    catch(error){
        const errorMessage = error.response?.data?.detail

        if (typeof errorMessage === "string"){
            setMessage(errorMessage)
        }
        else{
            setMessage('Invalid Otp')
        }
            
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
              VERIFY OTP
            </p>

            <h1 className="mt-3 text-3xl sm:text-4xl font-bold text-slate-900">
              Enter verification code
            </h1>

            <p className="mt-4 text-slate-600 leading-relaxed">
              Enter the verification code sent to your email address.
            </p>

          </div>


          {/* Card */}
          <div className="mt-10 bg-white border border-slate-200 rounded-2xl shadow-sm p-6 sm:p-8">

            <form
              className="space-y-6"
              onSubmit={handleSubmit}
            >

              {/* OTP */}
              <div>

                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Verification Code
                </label>

                <input
                  type="text"
                  value={otp}
                  onChange={(e) => {
                    setOtp(e.target.value)
                    setMessage('')
                }}
                  placeholder="Enter OTP"
                  className="w-full px-4 py-3 text-center text-lg tracking-[0.4em] rounded-lg border border-slate-300 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
                />

              </div>


              {/* Message */}
              {message && (
                <p className="text-center text-sm text-red-600">
                  {message}
                </p>
              )}


              {/* Submit */}
              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-3.5 rounded-lg font-semibold hover:bg-blue-700 hover:shadow-md transition duration-300"
              >
                Verify OTP
              </button>

            </form>


            {/* Back */}
            <Link
              to="/forgot-password"
              className="block text-center text-sm text-blue-600 font-semibold mt-6 hover:text-blue-700"
            >
              ← Back
            </Link>

          </div>

        </div>

      </main>

    </div>
  )
}

export default VerifyOtp