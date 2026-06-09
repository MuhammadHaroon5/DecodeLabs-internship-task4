const express = require("express");
const {
  getProducts,
  createProduct,
  updateProduct,
  deleteProduct,
} = require("../Controllers/Product.controllers");
const productRoute = express.Router();

productRoute.get("/products", getProducts);
productRoute.post("/product", createProduct);
productRoute.put("/product/:id", updateProduct);
productRoute.delete("/product/:id", deleteProduct);

module.exports = productRoute;