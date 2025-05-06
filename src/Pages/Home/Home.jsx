import React from 'react'
import Hero from '../../Components/Hero/Hero'
import Organizations from '../../Components/Organizations/Organizations'
import BankingFeatures from '../../Components/BankingFeatures/BankingFeatures'
import LatestNews from '../../Components/LatestNews/LatestNews'
import Testimonials from '../../Components/Testimonials/Testimonials'

function Home() {
  return (
    <div>
      <Hero/>
      <Organizations/>
      <BankingFeatures/>
      <LatestNews/>
      <Testimonials/>
    </div>
  )
}

export default Home