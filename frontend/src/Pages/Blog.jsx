import React from 'react'
import Header from '../Components/Header'
import WhySection from '../Components/WhySection'
import Footer from '../Components/Footer'

function Blog() {
  return (
   <>
   <Header/>
   <section className="inner_page_head">
         <div className="container_fuild">
            <div className="row">
               <div className="col-md-12">
                  <div className="full">
                     <h3>Blog List</h3>
                  </div>
               </div>
            </div>
         </div>
      </section>
      <WhySection/>
      <Footer/>
   </>
  )
}

export default Blog