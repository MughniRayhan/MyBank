import React from 'react'
import { Outlet, useNavigation } from 'react-router'
import Navbar from '../Components/Header/Navbar/Navbar'
import Footer from '../Components/Footer/Footer'
import Loader from '../Components/Loader/Loader';

function Root() {
  const {state} = useNavigation();
  return (
    <div>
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