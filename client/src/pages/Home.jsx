import React from 'react'
import Hero from '../components/Hero'
import FeaturedSection from '../components/FeaturedSection'
import Banner from '../components/Banner'
import Testimonials from '../components/Testimonials'
import Newsletter from '../components/Newsletter'
import PincodeForm from '../components/PincodeForm'


const home = () => {
  return (
    <>
    <Hero/>
    <FeaturedSection/>
    <Banner/>
     <PincodeForm />
    <Testimonials/>
    <Newsletter/>



     
    </>
  )
}

export default home
