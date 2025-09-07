import React, { useState } from 'react'
import VibeNetLogo from "../../assets/logo2.png"
import authservice from '../../backend/authService'
import { Button, Input } from "../ui/UI_Index"
import { Link, useNavigate } from "react-router-dom"
import { useForm } from 'react-hook-form'
import { useDispatch } from 'react-redux'
import { login } from '../../store/features/authSlice'
export default function Login() {
  const { handleSubmit, register, formState: { errors } } = useForm()
  const [error, setError] = useState("")
  const navigate = useNavigate()
  const dispatch = useDispatch()
 async function submitLoginForm(data) {
    setError("")

    try {
      await authservice.loginAccount({ ...data })
      const userData = await authservice.getCurrentUserAccount()
      dispatch(login(userData))
      navigate("/")
    } catch ({message}) {
      setError(message)
    }

    


  }
  return (
    <>
      <form className="dark:bg-gray-800 dark:border-2
       dark:text-white shadow-xl 
       rounded-2xl w-full
        max-w-sm p-8 flex flex-col  mx-auto my-50 space-y-2" onSubmit={handleSubmit(submitLoginForm)}>

        {/* Logo / Title */}
        <div className='flex items-center justify-center space-x-2'><img className='w-10 mb-3' src={VibeNetLogo} alt="" />
          <h1 className="text-3xl text-center font-bold dark:text-white mb-6">
            VibeNet Login
          </h1></div>

        <Input {...register("email", {
          required: "email is required",
          pattern: {
            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            message: "Please enter a valid email address"
          }
        })}

          label="Email" placeholder="Email" type="email"

        />
        <Input {...register("password", {
          required: "password is required",
          minLength: {
            value: 10,
            message: "Password must be at least 10 characters and contain a special character"
          },
          pattern: {
            value: /^(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).{10,}$/,
            message: "Password must be at least 10 characters and contain a special character",
          }

        })} label="Password" placeholder="Password" type="password" />



        <Button type='submit' className='cursor-pointer' buttonType='duotone' color='Pink to Orange'>
          Login In
        </Button>
        {error && <p className='text-red-600'>{error}</p>}
        {/* Divider */}
        <div className="flex items-center gap-3 w-full my-6">
          <span className="h-px bg-gray-300 flex-1"></span>
          <span className="text-gray-500 text-sm">OR</span>
          <span className="h-px bg-gray-300 flex-1"></span>
        </div>

        {/* Extra options */}
        {errors && <p className='text-red-700 font-light'>{errors?.email?.message}</p>}
        {errors && <p className='text-red-700 font-light'>{errors?.password?.message}</p>}
        <Link className="text-sm text-center text-pink-600 font-medium hover:underline">
          Forgot Password?
        </Link>

        <Link to="/signup" className='text-center text-pink-600 underline hover:text-pink-400'>Signup</Link>
      </form>

    </>
  );
}
