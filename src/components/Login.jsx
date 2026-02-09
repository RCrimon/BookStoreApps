import React from 'react'
import { useForm } from "react-hook-form"
import { Link } from 'react-router-dom'

const Login = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm()

  const onSubmit = (data) => {
    console.log("Login Data:", data);
    // Ekhane login logic hobe
  };

  return (
    <div>
      {/* 1. 'open' attribute-ti soriye deya hoyeche */}
      <dialog id="my_modal_1" className="modal">
        <div className="modal-box">
          {/* form tag-ti puro content-ke cover korbe */}
          <form onSubmit={handleSubmit(onSubmit)}>
            
            {/* Close button - onClick function thik kora hoyeche */}
            <Link to='/'
              className="btn btn-sm btn-ghost absolute right-2 top-2"
              onClick={() => document.getElementById('my_modal_1').close()}
            >
              ✕
            </Link>

            <h3 className='font-bold text-lg'>Login</h3>

            {/* Email Field */}
            <div className='mt-4 space-y-2'>
              <span>Email</span>
              <br />
              <input 
                type="email" 
                placeholder='Enter your email'
                className='w-80 px-3 py-1 border rounded-md outline-none'
                {...register("email", { required: true })}
              />
              <br />
              {errors.email && (<span className='text-sm text-red-600'>This field is required</span>)}
            </div>

            {/* Password Field */}
            <div className='mt-4 space-y-2'>
              <span>Password</span>
              <br />
              <input 
                type="password" 
                placeholder='Enter your Password'
                className='w-80 px-3 py-1 border rounded-md outline-none'
                {...register("password", { required: true })}
              />
              <br />
              {errors.password && (<span className='text-sm text-red-600'>This field is required</span>)}
            </div>

            {/* Login Button and Redirect */}
            <div className='flex justify-around mt-6'>
              <button 
                type="submit" 
                className='bg-pink-500 text-white px-3 py-1 rounded-md hover:bg-pink-700 duration-200'
              >
                Login
              </button>
              <p>Not registered?{" "}
                <Link to='/singup' className='text-fuchsia-700 cursor-pointer underline'>Signup</Link>
              </p>
            </div>
          </form>
        </div>
      </dialog>
    </div>
  )
}

export default Login
