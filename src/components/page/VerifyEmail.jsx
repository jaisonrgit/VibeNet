import React, { useEffect, useState } from 'react'
import { Mail } from 'lucide-react'
import authservice from '../../backend/authService'
import { useSelector } from 'react-redux'
function VerifyEmail() {
    const userData = useSelector(state => state.auth.userData)
    const [verifyBtn,setVerifyBtn] = useState(true)
    const [msg,setMsg] = useState("")

  const [email,setEmail] = useState("")

    const verifyEmail_Fun = async () =>{
        try{
            await authservice.sendEmailVerification() 
            setMsg(`Verification Link sent on ${email}`)
            setVerifyBtn(false)         
        }
        catch(error){
            setMsg(error.message)
        }
    }

    useEffect(()=>{
        setEmail(userData?.email)
    },[])

   return (<div className='mt-40 h-screen dark:text-white flex flex-col gap-y-3 items-center  '>
      <div className='flex items-center gap-x-4 p-6'>
        <h1 className='text-3xl text-center'>Please Verify your account Before posting</h1>
        <Mail className='mt-2 scale-200 shrink-0 text-pink-600 animate-pulse' />
      </div>
      <div>
       {verifyBtn && <button onClick={verifyEmail_Fun} className="animate-pulse cursor-pointer relative inline-flex items-center justify-center p-0.5 mb-2 me-2 overflow-hidden text-sm font-medium text-gray-900 rounded-lg group bg-gradient-to-br from-green-400 to-blue-600 group-hover:from-green-400 group-hover:to-blue-600 hover:text-white dark:text-white focus:ring-4 focus:outline-none focus:ring-green-200 dark:focus:ring-green-800">
        <span className="relative px-5 py-2.5 transition-all ease-in duration-75 bg-white dark:bg-gray-900 rounded-md group-hover:bg-transparent group-hover:dark:bg-transparent">
          Verify Account
        </span>
      </button>}
        {msg && <p className='text-center text-white'>status:- {msg}</p>}
      </div>
    </div>)
}

export default VerifyEmail
