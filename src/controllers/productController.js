const products = require("../data/products");
const ApiError = require("../utils/apiError");
const sendSuccess = require("../utils/apiResponse");

const ALLOWED_SORT_FIELDS = new Set(["id", "name", "price", "category", "brand", "stock", "rating"]);

const parsePositiveIntId = (rawId) => {
  if (!/^\d+$/.test(String(rawId))) {
    return null;
  }
  const id = Number(rawId);
  return Number.isSafeInteger(id) && id > 0 ? id : null;
};

const getNextProductId = () => {
  const highestId = products.reduce((maxId, product) => Math.max(maxId, product.id), 0);
  return highestId + 1;
};

const getProducts = async (req, res, next) => {
  const {
    page = 1,
    limit = 10,
    category,
    search,
    sort,
    order = "asc"
  } = req.query;

  const pageNumber = Number(page);
  const limitNumber = Number(limit);

  if (!Number.isInteger(pageNumber) || pageNumber < 1) {
    return next(new ApiError("Query parameter 'page' must be a positive integer", 400));
  }
  if (!Number.isInteger(limitNumber) || limitNumber < 1 || limitNumber > 100) {
    return next(new ApiError("Query parameter 'limit' must be an integer between 1 and 100", 400));
  }

  if (sort !== undefined && !ALLOWED_SORT_FIELDS.has(String(sort))) {
    return next(new ApiError(`Invalid sort field '${sort}'`, 400));
  }

  let result = [...products];

  if (category) {
    const categoryText = String(category).toLowerCase();
    result = result.filter(
      (product) => product.category.toLowerCase() === categoryText
    );
  }

  if (search) {
    const searchText = String(search).toLowerCase();
    result = result.filter((product) =>
      product.name.toLowerCase().includes(searchText)
    );
  }

  if (sort) {
    const sortField = String(sort);
    const sortOrder = String(order).toLowerCase() === "desc" ? -1 : 1;

    result.sort((firstProduct, secondProduct) => {
      if (firstProduct[sortField] < secondProduct[sortField]) return -1 * sortOrder;
      if (firstProduct[sortField] > secondProduct[sortField]) return 1 * sortOrder;
      return 0;
    });
  }

  const startIndex = (pageNumber - 1) * limitNumber;
  const endIndex = pageNumber * limitNumber;
  const paginatedProducts = result.slice(startIndex, endIndex);

  return sendSuccess(res, 200, "Success", {
    products: paginatedProducts,
    pagination: {
      page: pageNumber,
      limit: limitNumber,
      totalItems: result.length,
      totalPages: Math.ceil(result.length / limitNumber)
    }
  });
};

const getProductById = async (req, res, next) => {
  const productId = parsePositiveIntId(req.params.id);
  if (productId === null) {
    return next(new ApiError("Invalid product ID", 400));
  }

  const product = products.find((item) => item.id === productId);

  if (!product) {
    return next(new ApiError("Product not found", 404));
  }

  return sendSuccess(res, 200, "Success", product);
};

const createProduct = async (req, res) => {
  const { name, price, category, brand = "Generic", stock = 0, rating = 0 } = req.body;

  const newProduct = {
    id: getNextProductId(),
    name: name.trim(),
    price: Number(price),
    category: category.trim(),
    brand: brand.trim(),
    stock: Number(stock),
    rating: Number(rating)
  };

  products.push(newProduct);

  return sendSuccess(res, 201, "Product created successfully", newProduct);
};

const updateProduct = async (req, res, next) => {
  const productId = parsePositiveIntId(req.params.id);
  if (productId === null) {
    return next(new ApiError("Invalid product ID", 400));
  }

  const product = products.find((item) => item.id === productId);

  if (!product) {
    return next(new ApiError("Product not found", 404));
  }

  const { name, price, category, brand, stock, rating } = req.body;

  if (name !== undefined) product.name = name.trim();
  if (price !== undefined) product.price = Number(price);
  if (category !== undefined) product.category = category.trim();
  if (brand !== undefined) product.brand = brand.trim();
  if (stock !== undefined) product.stock = Number(stock);
  if (rating !== undefined) product.rating = Number(rating);

  return sendSuccess(res, 200, "Product updated successfully", product);
};

const deleteProduct = async (req, res, next) => {
  const productId = parsePositiveIntId(req.params.id);
  if (productId === null) {
    return next(new ApiError("Invalid product ID", 400));
  }

  const productIndex = products.findIndex((item) => item.id === productId);

  if (productIndex === -1) {
    return next(new ApiError("Product not found", 404));
  }

  products.splice(productIndex, 1);

  return res.status(204).send();
};

module.exports = {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct
};
