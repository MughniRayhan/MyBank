import React from 'react'
import { Outlet } from 'react-router'
import Navbar from '../Components/Header/Navbar/Navbar'
import Footer from '../Components/Footer/Footer'

function Root() {
  return (
    <div>
        <Navbar/>
        <Outlet/>
        <Footer/>
    </div>
  )
}

export default Root