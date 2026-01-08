import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Header from "../Components/Header";
import Footer from "../Components/Footer";

const ProductDetailPage = () => {
    const navigate = useNavigate();
    const { slug } = useParams();
    const [product, setProduct] = useState({});
    const [quantity, setQuantity] = useState(1);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        setLoading(true);
        setError(null);
        
        fetch(`http://localhost:5050/api/products/slug/${slug}`)
            .then((res) => {
                if (!res.ok) {
                    throw new Error(`HTTP error! Status: ${res.status}`);
                }
                return res.json();
            })
            .then((data) => {
                console.log("API Response:", data); // Debugging के लिए
                
                //  Dynamic रिस्पॉन्स हैंडलिंग
                if (data.success) {
                    // product array में से पहला आइटम लें
                    if (data.product && Array.isArray(data.product) && data.product.length > 0) {
                        setProduct(data.product[0]);
                    } else {
                        // अगर product array नहीं है तो सीधे data.product
                        setProduct(data.product || {});
                    }
                } else {
                    setError("Product not found");
                }
                setLoading(false);
            })
            .catch((error) => {
                console.error("Error fetching product:", error);
                setError(error.message);
                setLoading(false);
            });
    }, [slug]);

    if (loading) {
        return (
            <>
                <Header />
                <div style={{ padding: "50px", textAlign: "center" }}>
                    <h3>Loading product...</h3>
                </div>
                <Footer />
            </>
        );
    }

    if (error || !product || Object.keys(product).length === 0) {
        return (
            <>
                <Header />
                <div style={{ padding: "50px", textAlign: "center" }}>
                    <h3>{error || "Product not found"}</h3>
                    <button onClick={() => navigate("/products")} className="btn-primary">
                        ← Back to Products
                    </button>
                </div>
                <Footer />
            </>
        );
    }

    // Quantity functions
    const inc = () => {
        setQuantity(prev => prev + 1);
    };

    const dec = () => {
        setQuantity(prev => (prev > 1 ? prev - 1 : 1));
    };

    // Calculate total price - string price को number में convert करें
    const productPrice = parseFloat(product.price) || 0;
    const totalPrice = productPrice * quantity;

    // Add to cart function
    const handleAddToCart = () => {
        console.log(`Added ${quantity} of ${product.name} to cart`);
        alert(`Added ${quantity} × ${product.name} to cart!`);
    };

    return (
        <>
            <Header />
            <div className="container">
                <section className="detail-layout">
                    <div className="detail-image-wrap">
                        <img
                            src={product.image_url || "/images/placeholder.jpg"}
                            alt={product.name}
                            className="detail-image"
                            onError={(e) => {
                                e.target.src = "/images/placeholder.jpg";
                                e.target.alt = "Product image not available";
                            }}
                        />
                    </div>

                    <div className="detail-info">
                        <div className="detail-category-pill">
                            Category: {product.category_id || "General"}
                        </div>
                        <h1 className="detail-title">{product.name}</h1>

                        
                        <div className="detail-rating-row">
                            <span className="detail-rating-score">
                                {product.rating?.rate?.toFixed(1) ?? "4.5"}
                            </span>
                            <span className="detail-rating-count">
                                ({product.rating?.count ?? "120"} reviews)
                            </span>
                        </div>

                        <div className="detail-price">
                            ₹{productPrice.toFixed(2)}
                        </div>

                        <div className="detail-stock">
                            <span>Stock:</span> 
                            <span className={product.stock > 0 ? "in-stock" : "out-of-stock"}>
                                {product.stock > 0 ? `${product.stock} available` : "Out of stock"}
                            </span>
                        </div>

                        <h3 className="detail-subheading">Description</h3>
                        <p className="detail-description">
                            {product.description || "No description available"}
                        </p>

                        <div className="detail-qty-row">
                            <span>Quantity</span>
                            <div className="qty-control">
                                <button onClick={dec} disabled={quantity <= 1}>−</button>
                                <span>{quantity}</span>
                                <button onClick={inc}>+</button>
                            </div>
                        </div>

                        <button 
                            className="btn-primary detail-add-btn" 
                            onClick={handleAddToCart}
                            disabled={product.stock <= 0}
                        >
                            🛒 {product.stock > 0 ? "Add to Cart" : "Out of Stock"}
                        </button>

                        <div className="detail-total">
                            <span>Total Price:</span>
                            <span className="detail-total-value">₹{totalPrice.toFixed(2)}</span>
                        </div>

                        <div className="detail-sku">
                            <small>SKU: {product.sku || "N/A"}</small>
                        </div>
                    </div>
                </section>
            </div>
            <Footer />
        </>
    );
};

export default ProductDetailPage;