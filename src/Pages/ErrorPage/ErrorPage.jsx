import React from 'react'
import { Link } from 'react-router'

function ErrorPage() {
  return (
    <div className='bg-base-200 h-screen  relative '>
    <div className='flex flex-col justify-center items-center h-screen my-auto px-10 text-center'>
    <img src="/images/error.jpg" alt="" className='sm:w-[400px] rounded-2xl shadow '/>
    <h3 className='text-2xl text-red-400 font-bold mt-4'>404 Page Not Found</h3>
    <p className='mt-6 font-medium'>Oops! The page you're looking for doesn't exist</p>
    <Link to='/'>
    <button className='bg-[#176AE5] text-white font-bold sm:text-xl sm:px-[30px] px-5 py-3 sm:py-[15px] mt-5 rounded-md cursor-pointer'>
        Go Back Home
    </button>
    </Link>
</div>
</div>
  )
}

export default ErrorPage