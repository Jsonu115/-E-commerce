const express = require("express");
const router = express.Router();
const Productscontroller = require("../controllers/ProductsController");

router.get("/", Productscontroller.getAllProducts);
router.get("/category/:catid", Productscontroller.getProductsByCategory);
router.get("/slug/:slug", Productscontroller.getProductBySlug);

router.post("/", Productscontroller.insertProducts);
router.get("/:id", Productscontroller.getProductById);
router.put("/:id", Productscontroller.updateProduct);
router.delete("/:id", Productscontroller.deleteProduct);

module.exports = router;