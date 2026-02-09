import React from 'react'
import { useForm } from "react-hook-form"
import { Link } from 'react-router-dom'
import Login from './Login'

const singup = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm()

  const onSubmit = (data) => {
    console.log(data);
  };

  return (
    <div className='flex h-screen justify-center items-center'>
      <div className='border-2 shadow-md p-5 rounded-md'>
        <div className="relative">
          <Link to='/' className="btn btn-sm btn-ghost absolute right-0 top-0">✕</Link>
          <h3 className='font-bold text-lg'>Signup</h3>
          
          <form onSubmit={handleSubmit(onSubmit)}>
            {/* Name */}
            <div className='mt-4 space-y-2'>
              <span>Name</span><br />
              <input type="text" placeholder='Enter your name'
                className='w-80 px-3 py-1 border rounded-md outline-none'
                {...register("fullname", { required: true })} />
              <br />
              {errors.fullname && <span className='text-red-600 text-sm'>This field is required</span>}
            </div>

            {/* Email */}
            <div className='mt-4 space-y-2'>
              <span>Email</span><br />
              <input type="email" placeholder='Enter your email'
                className='w-80 px-3 py-1 border rounded-md outline-none'
                {...register("email", { required: true })} />
              <br />
              {errors.email && <span className='text-red-600 text-sm'>This field is required</span>}
            </div>

            {/* Password */}
            <div className='mt-4 space-y-2'>
              <span>Password</span><br />
              <input type="password" placeholder='Enter your Password'
                className='w-80 px-3 py-1 border rounded-md outline-none'
                {...register("password", { required: true })} />
              <br />
              {errors.password && <span className='text-red-600 text-sm'>This field is required</span>}
            </div>

            <div className='flex justify-around mt-4'>
              <button type='submit' className='bg-pink-500 text-white px-3 py-1 rounded-md cursor-pointer'>Signup</button>
              <p className='text-sm'>
                Have an account?{" "}
                <button
                  type="button" // টাইপ অবশ্যই বাটন হতে হবে
                  className='text-fuchsia-700 cursor-pointer underline'
                  onClick={() => document.getElementById('my_modal_1').showModal()} // মোডাল খোলার কমান্ড
                >
                  Log in
                </button>
                <Login /> {/* এখানে লগইন কম্পোনেন্ট থাকবে কিন্তু open থাকবে না */}
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default singup