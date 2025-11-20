import React from 'react'
import Hero from '../components/Hero'
import LatestCollection from '../components/LatestCollection'
import Title from '../components/Title'
import ProductItems from '../components/ProductItems'
import BestSeller from '../components/BestSeller'
import Ourpolicy from '../components/Ourpolicy'
import Newsletterbox from '../components/Newsletterbox'


 const Home = () => {
  return (
    <div>         
      <Hero/>
      <LatestCollection/>
      <Title/>
      <ProductItems/>
      <BestSeller/>       
      <Ourpolicy/> 
      <Newsletterbox/>         
    </div>
  )
}
export default Home;


