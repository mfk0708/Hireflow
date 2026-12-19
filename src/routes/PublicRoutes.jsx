import Home from "../pages/public/Home";
import Login from "../pages/public/Login";
import Register from "../pages/public/Register";
import CandidateRegister from "../pages/public/Candidate";
import RecruiterRegister from "../pages/public/Recruiter";
import ForgotPassword from "../pages/public/ForgotPassword";
import ResetPassword from "../pages/public/ResetPassword";
import VerifyOtp from "../pages/public/VerifyOtp";

const  PublicRoutes = [
  { path: "/", element: <Home /> },
  { path: "/login", element: <Login /> },
  { path: "/register", element: <Register /> },
  { path: "/register/candidate", element: <CandidateRegister /> },
  { path: "/register/recruiter", element: <RecruiterRegister /> },
  { path: "/forgot-password", element: <ForgotPassword /> },
  { path: "/reset-password", element: <ResetPassword /> },
  {path:"/verify-otp",element:<VerifyOtp/>}
];

export default PublicRoutes;