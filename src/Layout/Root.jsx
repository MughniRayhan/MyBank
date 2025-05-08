import React from 'react'
import { Outlet, useNavigation } from 'react-router'
import Navbar from '../Components/Header/Navbar/Navbar'
import Footer from '../Components/Footer/Footer'
import Loader from '../Components/Loader/Loader';
import { ToastContainer, toast } from 'react-toastify';

function Root() {
  const {state} = useNavigation();
  return (
    <div>
      <ToastContainer/>
        <header>
        <Navbar/>
        </header>
       <main>
       {state=="loading" ? <Loader/> : <Outlet/>}
       </main>
        <Footer/>
    </div>
  )
}

export default Root