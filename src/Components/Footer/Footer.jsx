import React from 'react'
import { NavLink } from 'react-router'

function Footer() {
  return (
    <footer className='sm:py-[100px] py-10 px-5 w-full bg-base-300 flex flex-col justify-center items-center gap-[32px] border-t border-gray-300 '>
    {/* logo */}
    <h2 className='font-bold text-3xl'>My<span className='text-primary'>Bank</span></h2>
     
       {/* Menu */}
       <div className='flex justify-center items-center gap-[48px] text-[#0F0F0F]/[70%] 
       font-medium text-lg pb-[32px] border-b border-b-[#0F0F0F]/[20%] px-4 w-full text-center'>
          <NavLink to='/' className='sm:text-lg text-base text-accent '>Home</NavLink>
          <NavLink to='/bill' className='sm:text-lg text-base text-accent '>Bills Page</NavLink>
          <NavLink to='/profile' className='sm:text-lg text-base text-accent '>My Profile</NavLink>
      </div>
      {/* social */}
     <div >
      <ul className="mt-[32px] flex justify-center items-center gap-[24px]">
      <li><a href="https://www.facebook.com/mughni.rayhan.tisha"><img src="/images/facebook.png" alt="" className="w-[30px]"/></a></li>
       <li><a href="https://github.com/MughniRayhan"><img src="/images/github.png" alt="" className="w-[30px]"/></a></li>
       <li><a href="https://www.linkedin.com/in/mughni-rayhan-1aa587317/"><img src="/images/linkedIn.png" alt="" className="w-[30px]"/></a></li>
      </ul>
     </div>
  </footer>
  )
}

export default Footer