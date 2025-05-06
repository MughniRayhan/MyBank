import React from 'react'
import { Outlet } from 'react-router'
import Navbar from '../Components/Header/Navbar/Navbar'
import Footer from '../Components/Footer/Footer'

function Root() {
  return (
    <div>
        <header>
        <Navbar/>
        </header>
       <main>
       <Outlet/>
       </main>
        <Footer/>
    </div>
  )
}

export default Root