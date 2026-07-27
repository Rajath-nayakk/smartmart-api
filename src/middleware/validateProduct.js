const ApiError = require("../utils/apiError");

const validateProduct = (req, res, next) => {
  const { name, price, category } = req.body;

  if (!name || typeof name !== "string" || name.trim() === "") {
    return next(new ApiError("Product name is required", 400));
  }

  if (price === undefined || Number(price) <= 0) {
    return next(new ApiError("Product price must be greater than 0", 400));
  }

  if (!category || typeof category !== "string" || category.trim() === "") {
    return next(new ApiError("Product category is required", 400));
  }

  next();
};

module.exports = validateProduct;
