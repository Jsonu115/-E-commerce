// Product Controller

const Product = require("../models/ProductsModel");

const getAllProducts = async(req, res) => {
    try {
        const products = await Product.getAllProducts();
        return res.status(200).json({
            success: true,
            products : products
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            error: "Failed to fetch products"
        });
    }
}

// insert product

const insertProducts = async (req, res) => {
    try {

        const data  = req.body;
        const product = await Product.insertProducts(data);
        return res.status(200).json({
            success: true,
            message: "Product inserted successfully",
            data: {
                id: product.insertId,
                ...req.body
            }
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            error: "Failed to insert product"
        });
    }
}

//select product by id
const getProductById = async (req, res) => {
    try {
        const Products = await Product.getProductById(req.params.id);
        return res.status(200).json({
            success: true,
            Products
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            error: "Failed to fetch product"
        });
    }   
}

// update product
const updateProduct = async (req, res) => {
 const id = req.params.id;  
 const data = req.body;
 //validate id 
 if(!id) {
    return res.status(400).json({
        success: false,
        message: "Product id is required"
    });
 }
   //validate data
   if(!data) {
    return res.status(400).json({
        success: false,
        message: "Product data is required"
    });
 }
    //check product exit
    const product = await Product.getProductById(id);
   if (product.length === 0) {
    return res.status(404).json({
        success: false,
        message: "Product not found"
    });
   }
   const results = await Product.updateProduct(data, id);
   //check if result is empty
   if (results.length === 0) {
    return res.status(500).json({
        success: false,
        message: "No Product updated"
    });
   }
   return res.status(200).json({
    success: true,
    data: results
   });
}

// delete product
const deleteProduct = async (req, res) => {
    try {
        await Product.deleteProduct(req.params.id);
        return res.status(200).json({
            success: true,
            message: "Product deleted successfully"
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            error: "Failed to delete product"
        });
    }   
}

//by category
const getProductsByCategory = async (req, res) => {
    try {
        const product = await Product.getProductByCategory(req.params.catid);
        return res.status(200).json({
            success: true,
            product
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            error: "Failed to fetch products"
        });
    }   
}   

//slug by
const getProductBySlug = async (req, res) => {
    try {
        const product = await Product.getProductBySlug(req.params.slug);
        return res.status(200).json({
            success: true,
            product
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            error: "Failed to fetch product"
        });
    }   
}

module.exports = {
    getAllProducts ,
    insertProducts,
    getProductById,
    updateProduct,
    deleteProduct,
    getProductsByCategory,
    getProductBySlug
}