const express = require("express");
const categoryRoute = express.Router();
const categoryControl = require("../Controller/categoryController");

categoryRoute.post("/categories", categoryControl.createCategory);
categoryRoute.get("/categories", categoryControl.getCategories);
categoryRoute.get("/categories/:id", categoryControl.getCategoryById);
categoryRoute.delete("/categories/:id", categoryControl.deleteCategory);

module.exports = categoryRoute;
