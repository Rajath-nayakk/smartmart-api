const express = require("express");
const productController = require("../controllers/productController");
const asyncHandler = require("../utils/asyncHandler");
const validateProduct = require("../middleware/validateProduct");

const router = express.Router();

router
  .route("/")
  .get(asyncHandler(productController.getProducts))
  .post(validateProduct, asyncHandler(productController.createProduct));

router
  .route("/:id")
  .get(asyncHandler(productController.getProductById))
  .put(validateProduct.validateProductUpdate, asyncHandler(productController.updateProduct))
  .delete(asyncHandler(productController.deleteProduct));

module.exports = router;
