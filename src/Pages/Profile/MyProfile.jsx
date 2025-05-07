import React, { use } from 'react'
import { AuthContext } from '../../Provider/AuthProvider'
import { Link } from 'react-router'

function MyProfile() {
  const {user} = use(AuthContext)
  return (
    <div className='flex justify-center items-center flex-col py-20 gap-3'>
      <img className='w-[200px] rounded-full' src={`${user ? user.photoURL : "https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"}`} alt="" />
      <h3 className='font-semibold text-xl'>Name: {`${user? user.displayName : ''}`}</h3>
      <p className='text-base'>email: {`${user? user.email : ''}`}</p>
      <Link to='/update-profile'><button className='btn btn-primary'>Update Profile</button></Link>
    </div>
  )
}

export default MyProfile