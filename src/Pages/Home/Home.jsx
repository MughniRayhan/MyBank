import React from 'react'
import Hero from '../../Components/Hero/Hero'
import Organizations from '../../Components/Organizations/Organizations'
import BankingFeatures from '../../Components/BankingFeatures/BankingFeatures'
import LatestNews from '../../Components/LatestNews/LatestNews'
import Testimonials from '../../Components/Testimonials/Testimonials'
import FaqBlog from '../../Components/FaqBlog/FaqBlog'

function Home() {
  return (
    <div>
      <Hero/>
      <Organizations/>
      <BankingFeatures/>
      <LatestNews/>
      <Testimonials/>
      <FaqBlog/>
    </div>
  )
}

export default Home