import React from 'react'
import Hero from '../../Components/Hero/Hero'
import Organizations from '../../Components/Organizations/Organizations'
import BankingFeatures from '../../Components/BankingFeatures/BankingFeatures'

function Home() {
  return (
    <div>
      <Hero/>
      <Organizations/>
      <BankingFeatures/>
    </div>
  )
}

export default Home