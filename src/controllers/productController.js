const products = require("../data/products");
const ApiError = require("../utils/apiError");
const sendSuccess = require("../utils/apiResponse");

const getNextProductId = () => {
  const highestId = products.reduce((maxId, product) => Math.max(maxId, product.id), 0);
  return highestId + 1;
};

const getProducts = async (req, res) => {
  const {
    page = 1,
    limit = 10,
    category,
    search,
    sort,
    order = "asc"
  } = req.query;

  let result = [...products];

  if (category) {
    result = result.filter(
      (product) => product.category.toLowerCase() === category.toLowerCase()
    );
  }

  if (search) {
    const searchText = search.toLowerCase();
    result = result.filter((product) =>
      product.name.toLowerCase().includes(searchText)
    );
  }

  if (sort) {
    const sortOrder = order.toLowerCase() === "desc" ? -1 : 1;

    result.sort((firstProduct, secondProduct) => {
      if (firstProduct[sort] < secondProduct[sort]) return -1 * sortOrder;
      if (firstProduct[sort] > secondProduct[sort]) return 1 * sortOrder;
      return 0;
    });
  }

  const pageNumber = Number(page);
  const limitNumber = Number(limit);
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
  const productId = Number(req.params.id);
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
    brand,
    stock: Number(stock),
    rating: Number(rating)
  };

  products.push(newProduct);

  return sendSuccess(res, 201, "Product created successfully", newProduct);
};

const updateProduct = async (req, res, next) => {
  const productId = Number(req.params.id);
  const product = products.find((item) => item.id === productId);

  if (!product) {
    return next(new ApiError("Product not found", 404));
  }

  const { name, price, category, brand, stock, rating } = req.body;

  if (name !== undefined) product.name = name;
  if (price !== undefined) product.price = Number(price);
  if (category !== undefined) product.category = category;
  if (brand !== undefined) product.brand = brand;
  if (stock !== undefined) product.stock = Number(stock);
  if (rating !== undefined) product.rating = Number(rating);

  return sendSuccess(res, 200, "Product updated successfully", product);
};

const deleteProduct = async (req, res, next) => {
  const productId = Number(req.params.id);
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
