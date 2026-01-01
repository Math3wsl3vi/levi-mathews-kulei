import Clients from '@/components/home/Clients'
import Footer from '@/components/home/Footer'
import GallerySection from '@/components/home/GallerySection'
import Hero from '@/components/home/Hero'
import Works from '@/components/sections/Works'
import React from 'react'

const page = () => {
  return (
    <div className=''>
      <Hero/>
      <GallerySection/>
      <Clients/>
      <Works/>
      <Footer/>
    </div>
  )
}

export default page