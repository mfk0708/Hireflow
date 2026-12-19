import { Link,useNavigate } from 'react-router-dom'
import { useState } from 'react'
import axios from 'axios'
import API_URL from '../../config/api_url'

function CandidateRegister() {


const [form,setForm] = useState({

    "name":'',
    "email":'',
    "password":'',
    "location":'',
    "professional_title":'',
    "agree":false

  })
  const [message,setMessage]= useState('')
  const [messageType, setMessageType] = useState('')
  const navigate = useNavigate()
  const handleChange = (e) => {
  const { name, value, type, checked } = e.target

  setForm((prev) => ({
    ...prev,
    [name]: type === 'checkbox' ? checked : value
  }))
}

  const handleSubmit= async(e)=>{
    e.preventDefault()

    if (!form.agree){
      alert("Please agree to the terms and condition")
      return
    }

try{
    const response = await axios.post(
      `${API_URL}/users/candidate`,
      {
        name:form.name,
        email:form.email,
        password:form.password,
        location:form.location,
        professional_title:form.professional_title
      }
    )
    console.log(response.data)
    setMessageType("success")
    setMessage('Account Created Successfully,Redirecting to Login')

    setTimeout(() => {
  navigate('/login')
}, 3000)}
  
  catch(error){
    setMessageType("error")
    setMessage(error.response?.data?.detail || "Something went wrong" ||"something went wrong")
  }}
  
  

return (
    <div className="min-h-screen bg-slate-50">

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

    
      <main className="w-full max-w-2xl mx-auto px-4 sm:px-6 py-12">

        <div className="text-center">

          <p className="text-sm font-semibold tracking-wider text-blue-600">
            CANDIDATE ACCOUNT
          </p>

          <h1 className="mt-3 text-3xl sm:text-4xl font-bold text-slate-900">
            Create your profile
          </h1>

          <p className="mt-4 text-slate-600 leading-relaxed">
            Tell us a little about yourself and start discovering
            opportunities that match your skills.
          </p>

        </div>


        <div className="mt-10 bg-white border border-slate-200 rounded-2xl shadow-sm p-6 sm:p-8">

          <form className="space-y-6"
          onSubmit={handleSubmit}>

   {message && (
  <div
    className={`mb-4 rounded-lg border px-4 py-3 text-sm ${
      messageType === 'success'
        ? 'bg-green-50 border-green-200 text-green-700'
        : 'bg-red-50 border-red-200 text-red-700'
    }`}
  >
    {message}
  </div>
)}
      
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Full Name
              </label>

              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Enter your full name"
                className="w-full px-4 py-3 rounded-lg border border-slate-300 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
              />
            </div>

     
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Email Address
              </label>

              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className="w-full px-4 py-3 rounded-lg border border-slate-300 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
              />
            </div>

  
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Password
              </label>

              <input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="Create a secure password"
                className="w-full px-4 py-3 rounded-lg border border-slate-300 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
              />

              <p className="mt-2 text-xs text-slate-500">
                Use at least 8 characters.
              </p>
            </div>

       
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Location
              </label>

              <input
                type="text"
                name='location'
                value={form.location}
                onChange={handleChange}
                placeholder="City, Country"
                className="w-full px-4 py-3 rounded-lg border border-slate-300 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
              />
            </div>

          
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Current or Desired Role
              </label>

              <input
                type="text"
                name="professional_title"
                value={form.professional_title}
                onChange={handleChange}
                placeholder="e.g. Frontend Developer"
                className="w-full px-4 py-3 rounded-lg border border-slate-300 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
              />
            </div>

         
            <label className="flex items-start gap-3 cursor-pointer">

              <input
                type="checkbox"
                name="agree"
                checked={form.agree}
                onChange={handleChange}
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

          
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3.5 rounded-lg font-semibold hover:bg-blue-700 transition duration-300"
            >
              Create Candidate Account
            </button>

          </form>

        </div>
        <p className="text-center text-sm text-slate-600 mt-8">

          Are you a recruiter?{' '}

          <Link
            to="/register/recruiter"
            className="text-blue-600 font-semibold hover:text-blue-700"
          >
            Create a recruiter account
          </Link>

        </p>

      </main>

    </div>
  )
}

export default CandidateRegister