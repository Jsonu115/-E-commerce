import React from 'react'
import Header from '../Components/Header'
import WhySection from '../Components/WhySection'
import NewArrival from '../Components/NewArrival'
import Footer from '../Components/Footer'

function About() {
  return (
    <>
   <Header/> 
     <section className="inner_page_head">
         <div className="container_fuild">
            <div className="row">
               <div className="col-md-12">
                  <div className="full">
                     <h3>About us</h3>
                  </div>
               </div>
            </div>
         </div>
      </section>
      <WhySection/>
      <NewArrival/>
      <Footer/> 
    </>

  )
}

export default About