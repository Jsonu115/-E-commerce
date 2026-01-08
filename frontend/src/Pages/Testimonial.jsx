import React from 'react'
import Header from '../Components/Header'
import Clint from '../Components/Clint'
import Footer from '../Components/Footer'

function Testimonial() {
  return (
   <>
   <Header/>
    <section className="inner_page_head">
         <div className="container_fuild">
            <div className="row">
               <div className="col-md-12">
                  <div className="full">
                     <h3>Testimonial</h3>
                  </div>
               </div>
            </div>
         </div>
      </section>
      <Clint/>
      <Footer/>
   </>
  )
}

export default Testimonial