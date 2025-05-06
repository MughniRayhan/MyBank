import React from 'react'
import Hero from '../../Components/Hero/Hero'
import Organizations from '../../Components/Organizations/Organizations'
import BankingFeatures from '../../Components/BankingFeatures/BankingFeatures'
import LatestNews from '../../Components/LatestNews/LatestNews'

function Home() {
  return (
    <div>
      <Hero/>
      <Organizations/>
      <BankingFeatures/>
      <LatestNews/>
    </div>
  )
}

export default Home