import React from 'react'
// import Slidingline from './Slidingline'
import NewYearSaleBanner from './NewYearSaleBanner'
import Navbar from './Navbar'
import CardSlider from './CardSlider'
import Heromain from './Heromain'
import Trouser from './Trouser'
import RexzoLoop from './RexzoLoop'
import Multipleitems from './Multipleitems'
import Bannerimg from './Bannerimg'
import Hoodies from './Hoodies'
import Footer from './Footer'

const Mainpageuser = () => {
  return (
    <div>
      {/* <Slidingline/> */}
      <NewYearSaleBanner/>
      <Navbar/>
      <CardSlider/>
      <Heromain/>
      <Trouser/>
      <RexzoLoop/>
      <Multipleitems/>
      <Bannerimg/>
      <Hoodies/>
       <Footer/>
    </div>
  )
}

export default Mainpageuser
