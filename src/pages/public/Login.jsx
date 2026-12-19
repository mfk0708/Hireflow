import { Link,useNavigate } from 'react-router-dom'
import { useState } from 'react'
import axios from 'axios'
import API_URL from '../../config/api_url'

function Login() {
const [form,setForm]=useState({
  email:"",
  password:'',
  remember:false
})
const navigate = useNavigate()

const handleChange=(e)=>{
  const {name,value,type,checked} = e.target
  setForm((prev)=>({
  ...prev,
  [name]:type === "checkbox"?checked:value
}))
}

const handleSubmit=async(e)=>{
  e.preventDefault()

try{
  const response = await axios.post(`${API_URL}/auth/login`,{
    email:form.email,
    password:form.password
    
  })
  console.log(response)


  if (form.remember){
    
  localStorage.setItem(
    "access_token",
    response.data.access_token
  )
  sessionStorage.removeItem("access_token")
  }
  else{
    sessionStorage.setItem(
       "access_token",
    response.data.access_token
    )
    localStorage.removeItem("access_token")
  }

  const token = localStorage.getItem('access_token')|| sessionStorage.getItem('access_token')
  console.log(token)

  const userResponse = await axios.get(`${API_URL}/auth/me`,
    {
      headers:{
        Authorization:`Bearer ${token}`
      }
    }
  )

   const user = userResponse.data

   if (user.role === 'candidate'){
    navigate('/candidate/dashboard')
   }
   else if (user.role === 'recruiter'){
    navigate('/recruiter/dashboard')
   }
  console.log(userResponse.data)
}

catch(error){
   error.response?.data?.detail ||
      "Something went wrong"
}
}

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
            Don't have an account?{' '}

            <Link
              to="/register"
              className="text-blue-600 font-semibold hover:text-blue-700"
            >
              Get started
            </Link>
          </p>

        </div>

      </header>


      {/* Main */}
      <main className="min-h-[calc(100vh-73px)] flex items-center justify-center px-4 sm:px-6 py-12">

        <div className="w-full max-w-md">

          {/* Heading */}
          <div className="text-center">

            <p className="text-sm font-semibold tracking-wider text-blue-600">
              WELCOME BACK
            </p>

            <h1 className="mt-3 text-3xl sm:text-4xl font-bold text-slate-900">
              Sign in to HireFlow AI
            </h1>

            <p className="mt-4 text-slate-600 leading-relaxed">
              Continue your journey and discover smarter opportunities.
            </p>

          </div>


          {/* Login Card */}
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
                  name='email'
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
                />

              </div>


              {/* Password */}
              <div>

                <div className="flex items-center justify-between mb-2">

                  <label className="text-sm font-medium text-slate-700">
                    Password
                  </label>

                  <Link to={'/forgot-password'}>
                  <button
                    type="button"
                    className="text-sm text-blue-600 font-medium hover:text-blue-700"
                  >
                    Forgot password?
                  </button>
                  </Link>

                </div>

                <input
                  type="password"
                  name='password'
                  value={form.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
                />

              </div>


              {/* Remember Me */}
              <label className="flex items-center gap-3 cursor-pointer">

                <input
                  type="checkbox"
                  name='remember'
                  checked={form.remember}
                  onChange={handleChange}
                  className="h-4 w-4 accent-blue-600"
                />

                <span className="text-sm text-slate-600">
                  Remember me
                </span>

              </label>


              {/* Login Button */}
              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-3.5 rounded-lg font-semibold hover:bg-blue-700 hover:shadow-md transition duration-300"
              >
                Sign In
              </button>

            </form>


            {/* Divider */}
            <div className="flex items-center gap-4 my-8">

              <div className="flex-1 h-px bg-slate-200"></div>

              <span className="text-sm text-slate-400">
                OR
              </span>

              <div className="flex-1 h-px bg-slate-200"></div>

            </div>


            {/* Register */}
            <p className="text-center text-sm text-slate-600">

              New to HireFlow AI?{' '}

              <Link
                to="/register"
                className="text-blue-600 font-semibold hover:text-blue-700"
              >
                Create an account
              </Link>

            </p>

          </div>

        </div>

      </main>

    </div>
  )
}

export default Login