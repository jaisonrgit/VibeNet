import { Link, useNavigate } from "react-router-dom";
import {Button} from "../ui/UI_Index"
import Input from "../ui/Input";
import { useForm } from "react-hook-form";
import { useState } from "react";
import authservice from "../../backend/authService";
import databaseService from "../../backend/databaseService";
import { useDispatch } from "react-redux";
import { login } from "../../store/features/authSlice";
export default function Signup() {
  const {handleSubmit,register,formState : {errors}} = useForm()
  const [error,setError] = useState(false)
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [loading,setLoading] = useState(false)
 async function createAccountForm(data){
  setLoading(true)
  setError("")
     
      const  result = await databaseService.getUserProfile({...data})
     
      if(result?.total === 0){
        try {
          const appwriteUser =  await authservice.createAccount(data)
          
         try{
         const userData = await authservice.getCurrentUserAccount()
         const userProfile = await databaseService.createProfile({...data,
          userId : userData.$id})

         dispatch(login(userData))
          navigate("/")
         }
         catch(error){
          console.warn(error)
         }
        

        } catch (error) {
          setError(error)
        }


      }
      

      else{
        setError("username is not available")
      }

      setLoading(false)
  }
  return (
    <>
      {/* Signup Card */}
      <form className="dark:bg-gray-800
       dark:text-white dark:border 
       space-y-3 shadow-xl rounded-2xl
        mx-auto my-30 max-w-sm p-8 flex 
        flex-col "
        onSubmit={handleSubmit(createAccountForm)}
        >
        
        {/* Logo / Title */}
        <h1 className="text-3xl text-center font-bold dark:text-white  mb-6">
          Create Account
        </h1>

       <Input {...register("name",{
        required : "name is reqired",
        minLength : {
          value : 2,
          message : "Name must be at least 2 characters long"
        }
       })} label = "Name" placeholder = "name" type = "name"/>

       <Input {...register("email",{
        required : "email is required",
         pattern : {
          value : /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
          message : "Please enter a valid email address"
        }
       })} 
       
       label = "Email" placeholder = "Email" type = "email"
       
       />

       <Input {...register("password",{
        required : "password is required",
        minLength : {
          value : 10,
          message : "Password must be at least 10 characters and contain a special character"
        },
        pattern : {
          value : /^(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).{10,}$/,
          message : "Password must be at least 10 characters and contain a special character",
        }
        
       })} label = "Password" placeholder = "Password" type = "password"/>

       <Input
        {...register("username",{
        required : "username is required",
        minLength : {
          value : 5,
          message : "username must be atleast 5 characters"
        },
        pattern : {
          value : /^(?=.{3,30}$)(?![_.])(?!.*[_.]{2})(?=.*[a-zA-Z])[a-zA-Z0-9._]+(?<![_.])$/,
          message : "Only letters, numbers, underscores and dots are allowed"
        }
       })} label = "Username" placeholder = "Username" type = "username"/>
        {error && <p className="text-red-600">{error.message}</p>}
       
        <Button disabled = {loading} type="submit" className="cursor-pointer" buttonType="monochrome" color="Pink">
            Sign Up
        </Button>
          {errors && <p className="text-red-600">{errors?.name?.message}</p>}
          {errors && <p className="text-red-600">{errors?.email?.message}</p>}
          {errors && <p className="text-red-600">{errors?.password?.message}</p>}
          {errors && <p className="text-red-600">{errors?.username?.message}</p>}

       
        <div className="flex items-center gap-3 w-full my-6">
          <span className="h-px bg-gray-300 flex-1"></span>
          <span className="text-gray-500 text-sm">OR</span>
          <span className="h-px bg-gray-300 flex-1"></span>
        </div>

      
        <p className="text-sm text-gray-600">
          Already have an account?{" "}
          <Link to="/login" className="text-pink-600 font-medium hover:underline">
            Log in
          </Link>
        </p>
      </form>
  
  </>
  );
}
