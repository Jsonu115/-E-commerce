import React from 'react'
import Header from '../Components/Header'
import Homeproduct from '../Components/Homeproduct'
import Footer from '../Components/Footer'
function Products() {
  return (
   <>
   <Header/>
    <section className="inner_page_head">
         <div className="container_fuild">
            <div className="row">
               <div className="col-md-12">
                  <div className="full">
                     <h3>Product Grid</h3>
                  </div>
               </div>
            </div>
         </div>
      </section>
      <Homeproduct/>
      <Footer/>
   </>
  )
}

export default Products