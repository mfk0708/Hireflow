import { useState,useEffect } from "react";
import axios from "axios";
import { Navigate } from "react-router-dom";
import API_URL from "../../config/api_url";


function ProtectedRoute({children,allowedRole}){
    const [loading,setLoading]=useState(true)
    const [authorized,setAuthorized]=useState(false)

 useEffect(()=>{
    const checkUser = async()=>{

        const token = sessionStorage.getItem('access_token')|| localStorage.getItem('access_token')
    

    if (!token){
        setLoading(false)
        return
    }

    try{
        const response = await axios.get(`${API_URL}/auth/me`,{
            headers:{
                Authorization:`Bearer ${token}`
            }
        })

       const user = response.data

        if (user.role === allowedRole){
            setAuthorized(true)
        }
    }
    catch(error){
        sessionStorage.removeItem('access_token')
        localStorage.removeItem('access_token')
    }
    finally{
        setLoading(false)
    }

}
checkUser()
 },[allowedRole])


 if(loading){
    return <div>Loading...</div>
 }

 if(!authorized){
    return <Navigate to={'/login'} replace/>
 }

 return children
}

export default ProtectedRoute;