const ApiError = require("../utils/apiError");

const isValidPositiveNumber = (val) => {
  const num = Number(val);
  return typeof val !== "boolean" && val !== "" && val !== null && Number.isFinite(num) && num > 0;
};

const isValidNonNegativeNumber = (val) => {
  const num = Number(val);
  return typeof val !== "boolean" && val !== "" && val !== null && Number.isFinite(num) && num >= 0;
};

const validateCommonOptionalFields = (body) => {
  const { stock, rating, brand } = body;

  if (brand !== undefined && (typeof brand !== "string" || brand.trim() === "")) {
    return "Product brand must be a non-empty string";
  }

  if (stock !== undefined && (!isValidNonNegativeNumber(stock) || !Number.isInteger(Number(stock)))) {
    return "Product stock must be a non-negative integer";
  }

  if (rating !== undefined) {
    const ratingNum = Number(rating);
    if (!isValidNonNegativeNumber(rating) || ratingNum > 5) {
      return "Product rating must be between 0 and 5";
    }
  }

  return null;
};

const validateProduct = (req, res, next) => {
  if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
    return next(new ApiError("Request body must be a JSON object", 400));
  }

  const { name, price, category } = req.body;

  if (!name || typeof name !== "string" || name.trim() === "") {
    return next(new ApiError("Product name is required", 400));
  }

  if (price === undefined || !isValidPositiveNumber(price)) {
    return next(new ApiError("Product price must be a finite number greater than 0", 400));
  }

  if (!category || typeof category !== "string" || category.trim() === "") {
    return next(new ApiError("Product category is required", 400));
  }

  const optionalError = validateCommonOptionalFields(req.body);
  if (optionalError) {
    return next(new ApiError(optionalError, 400));
  }

  next();
};

const validateProductUpdate = (req, res, next) => {
  if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
    return next(new ApiError("Request body must be a JSON object", 400));
  }

  const { name, price, category } = req.body;

  if (name !== undefined && (typeof name !== "string" || name.trim() === "")) {
    return next(new ApiError("Product name must be a non-empty string", 400));
  }

  if (price !== undefined && !isValidPositiveNumber(price)) {
    return next(new ApiError("Product price must be a finite number greater than 0", 400));
  }

  if (category !== undefined && (typeof category !== "string" || category.trim() === "")) {
    return next(new ApiError("Product category must be a non-empty string", 400));
  }

  const optionalError = validateCommonOptionalFields(req.body);
  if (optionalError) {
    return next(new ApiError(optionalError, 400));
  }

  next();
};

validateProduct.validateProductUpdate = validateProductUpdate;
module.exports = validateProduct;
