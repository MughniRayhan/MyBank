import React from 'react'
import { use } from 'react'
import { Link, NavLink } from 'react-router'
import { AuthContext } from '../../../Provider/AuthProvider'
import { toast } from 'react-toastify';

const billPromise = fetch("/billsdata.json").then((res)=>res.json())
function Navbar() {
  const {user,setUser,logOut,balance,setFilteredType} = use(AuthContext);
   const bills = use(billPromise);
  const handleLogOut = () =>{
    logOut()
      .then((result) => {
       toast.success("log out successfully");
        setUser(null);
       

      }).catch((error) => {
        toast.error(error.message)
      });
      
  }

  const links = <>
   <li className='text-lg text-accent '><NavLink to='/'>Home</NavLink></li>
   <li className='text-lg text-accent '><NavLink to='/bill'>
   {user ? 
(
  <div className="dropdown">
    <div tabIndex={0} role="button">My Bills</div>
    <ul tabIndex={0} className="dropdown-content menu bg-base-100 rounded-box z-10 w-52 p-2 shadow-sm">
      {[...new Set(bills.map((b) => b.bill_type))].map((type, i) => (
        <li key={i} onClick={()=>setFilteredType({type})}>{type}</li>
      ))}
    </ul>
  </div>
)
: 
'My Bills'
}
   </NavLink></li>
   <li className='text-lg text-accent '><NavLink to='/profile'>My Profile</NavLink></li>
  </>
  return (
    <nav className="navbar bg-base-100 shadow-sm sm:px-8 px-5">
  <div className="navbar-start">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex={0}
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
      {links}
      </ul>

    </div>
    <h2 className='font-bold text-3xl'>My<span className='text-primary'>Bank</span></h2>
  </div>
  {/* menu */}
  <div className="navbar-center hidden lg:flex">
    <ul className="menu menu-horizontal px-1">
    {links}
    </ul>
  </div>
  <div className="navbar-end flex sm:gap-5 gap-3">
  {
    user 
    ? 
    <div className="dropdown dropdown-end">
    <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
      <div className="w-10 rounded-full">
       <img   src={`${user ? user.photoURL : "https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"}`}  alt="" />
      </div>
    </div>
    <ul
      tabIndex={0}
      className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52  shadow-xl p-4">
      <li>
        <a className="justify-between text-base font-semibold">
         Current Balance: {balance} BDT
        </a>
      </li>
      <li><button onClick={handleLogOut} className='btn btn-primary mt-4'>Logout</button></li>
    </ul>
  </div>
   : 
  <>
  <Link to='/login'><button className="sm:btn sm:btn-secondary text-sm text-secondary cursor-pointer">Login</button></Link>
  <Link to='register'><button className="sm:btn sm:btn-primary text-sm text-primary  cursor-pointer">Register</button></Link>
  </>
  }
  </div>
</nav>
  )
}

export default Navbar