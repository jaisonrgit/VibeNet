import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
function AuthLayout({children,authentication = false}) {
    const navigate = useNavigate()
    
    const authStatus = useSelector(state => state.auth.authStatus)
    useEffect(()=>{
          if(authentication && !authStatus){
      navigate("/login")
    }

    else if(!authentication && !authStatus){
      navigate("/login")
    }
    else if(!authentication && authStatus){ //login pages etc
      navigate("/")
    }

    },[])

    
      return children // else if(authentication && authStatus){
  

}

export default AuthLayout
