const express = require("express");
const productRoute = express.Router();
const productControl = require("../Controller/productController");

productRoute.post("/products", productControl.createProduct);
productRoute.get("/products", productControl.getProducts);
productRoute.get("/products/:id", productControl.getProductById);
productRoute.delete("/products/:id", productControl.deleteProduct);
productRoute.patch("/products/:id", productControl.updateProduct);

module.exports = productRoute;
