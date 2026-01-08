import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

function Homeproduct() {
   const [products, setProducts] = useState([]);
   useEffect(() => {
      fetch('http://localhost:5050/api/products')
      .then((res) => res.json())
      .then((data) => {
         setProducts(data.products);
      });
   }, []);

  return (
   <>
    <section className="product_section layout_padding">
         <div className="container">
            <div className="heading_container heading_center">
               <h2>
                  Our <span>products</span>
               </h2>
            </div>
            <div className="row">
               {products.map((product, index) => (
                  <div key={index} className="col-sm-6 col-md-4 col-lg-4">
                  <div className="box">
                     <div className="option_container">
                        <div className="options">
                           {/* Use Link instead of a tag and link to product detail page */}
                           <Link to={`/product/${product.slug}`} className="option1">
                              View Detail
                           </Link>
                        </div>
                     </div>
                     <div className="img-box">
                        <img src={product.image_url} alt={product.name}/>
                     </div>
                     <div className="detail-box">
                        <h5>
                           {product.name}
                        </h5>
                        <h6>
                           ₹{product.price}
                        </h6>
                     </div>
                  </div>
               </div>
               ))}
            </div>
         </div>
      </section>
   </>
  )
}

export default Homeproduct