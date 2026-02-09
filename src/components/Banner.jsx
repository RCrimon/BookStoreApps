import React from 'react'


const Banner = () => {
  return (
    <>
      <div className='max-w-screen-2xl container mx-auto md:px-20 px-4 flex md:flex-row flex-col my-10' >
        <div className='md:w-1/2 w-full md:mt-0 mt-20 order-2 md:order-1'>
          <div className='space-y-5 md:space-y-10 mt-0 md:mt-26'>
            <h1 className='text-3xl font-bold leading-10'>
              Hello, welcomes here to learn something <span className='text-red-400'>new everyday!!!</span>
            </h1>

            <p>
              Lorem ipsum dolor sit amet amet consectetur adipisicing elit. Architecto a libero voluptates nostrum optio, praesentium  aperiam ab beatae, voluptatum minus porro.
            </p>

              <label className="input validator border-2 border-gray-500 outline-none w-full">
              <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
              <g
              strokeLinejoin="round"
              strokeLinecap="round"
              strokeWidth="2.5"
              fill="none"
              stroke="currentColor"
              >
              <rect width="20" height="16" x="2" y="4" rx="2"></rect>
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
              </g>
              </svg>
              <input className='outline-none' type="email" placeholder="mail@site.com" required />
              </label>
          </div>
              <button className="btn bg-red-400 mt-6">Secondary</button>
        </div>
        <div className='w-full md:w-1/2 h-64 md:mb-0 mb-5 order-1 md:order-2 '>
            <img className='w-full' src="/Banner.png" alt="Banner" />
        </div>
      </div>
    </>
  )
}

export default Banner
