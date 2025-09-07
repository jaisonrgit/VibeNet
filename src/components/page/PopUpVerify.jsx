import React, { useEffect, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import authservice from '../../backend/authService'
import VibeNetLogo from "../../assets/logo2.png"
import { useSelector } from 'react-redux'
function Verify() {
  const userData = useSelector(state => state.auth.userData)
  const [msg, setMsg] = useState("Verifying your email.....")
  const [param] = useSearchParams()
  const navigate = useNavigate()

  async function verifyEmail() {

    const userId = param.get("userId")
    const secret = param.get("secret");
    try {
      const msg = await authservice.confirmEmailVerification({userId,secret})
      setMsg("Email Verification sucessfull")
      
    }
    catch ({ message }) {
      console.log("hello")
      setMsg(message)
      SetShowOpt(true)
      
    }
  }

  useEffect(() => {
    if(userData.emailVerification) navigate("/")
    else verifyEmail()
  }, [])
  return (
    <div className='dark:text-white text-3xl text-center flex flex-col justify-center h-screen gap-y-5 items-center'>
      <h1 className='text-3xl font-bold underline decoration-pink-600'>Email Verification</h1>
      <div className='flex items-center gap-x-2'><img className='w-15' src={VibeNetLogo} alt="" />
        <div className='text-5xl font-bold'>VibeNet</div>
      </div>
      {msg}
      
       
    </div>
  )
}

export default Verify
