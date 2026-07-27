# SmartMart API

SmartMart API is a beginner-friendly, production-shaped Node.js and Express.js project for Day 1 of **Advanced Backend System Design & AI-driven Data Systems**.

The project teaches REST API fundamentals without adding a database, authentication, ORM, or TypeScript. Product data is stored in a simple in-memory JavaScript array so students can focus on backend concepts first.

## Learning Outcomes

By completing this project, students will learn:

- Node.js server development
- Express.js application setup
- REST API design
- API versioning
- Express routing
- Middleware
- Controllers
- HTTP methods
- Status codes
- Pagination
- Filtering
- Searching
- Sorting
- Error handling
- Clean backend folder structure

## Tech Stack

- Node.js 20+
- Express.js
- dotenv
- nodemon
- In-memory JavaScript array

## Folder Structure

```text
smartmart-api/
├── package.json
├── .gitignore
├── .env.example
├── README.md
├── server.js
├── postman/
│   └── SmartMart API Day 1.postman_collection.json
└── src/
    ├── app.js
    ├── config/
    │   └── env.js
    ├── controllers/
    │   └── productController.js
    ├── data/
    │   └── products.js
    ├── middleware/
    │   ├── errorHandler.js
    │   ├── logger.js
    │   ├── notFound.js
    │   └── validateProduct.js
    ├── routes/
    │   ├── index.js
    │   └── productRoutes.js
    └── utils/
        ├── apiError.js
        ├── apiResponse.js
        └── asyncHandler.js
```

## Installation

```bash
npm install
```

Create a `.env` file by copying `.env.example`.

```bash
PORT=5000
NODE_ENV=development
```

## Run The Project

```bash
npm run dev
```

The API will run at:

```text
http://localhost:5000
```

## Response Format

Success response:

```json
{
  "success": true,
  "message": "Success",
  "data": []
}
```

Error response:

```json
{
  "success": false,
  "message": "Product not found"
}
```

## API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/` | Welcome route |
| GET | `/api/v1/products` | Get all products |
| GET | `/api/v1/products/:id` | Get one product |
| POST | `/api/v1/products` | Create a product |
| PUT | `/api/v1/products/:id` | Update a product |
| DELETE | `/api/v1/products/:id` | Delete a product |

## Query Parameters

| Feature | Example |
| --- | --- |
| Pagination | `/api/v1/products?page=1&limit=5` |
| Category filter | `/api/v1/products?category=Electronics` |
| Search | `/api/v1/products?search=laptop` |
| Sort ascending | `/api/v1/products?sort=price&order=asc` |
| Sort descending | `/api/v1/products?sort=price&order=desc` |

## Sample Requests

Get all products:

```bash
curl http://localhost:5000/api/v1/products
```

Get one product:

```bash
curl http://localhost:5000/api/v1/products/1
```

Create product:

```bash
curl -X POST http://localhost:5000/api/v1/products \
  -H "Content-Type: application/json" \
  -d "{\"name\":\"Smart Watch\",\"price\":149,\"category\":\"Electronics\",\"brand\":\"WristTech\",\"stock\":40,\"rating\":4.3}"
```

Update product:

```bash
curl -X PUT http://localhost:5000/api/v1/products/1 \
  -H "Content-Type: application/json" \
  -d "{\"price\":1199,\"stock\":20}"
```

Delete product:

```bash
curl -X DELETE http://localhost:5000/api/v1/products/1
```

## Sample Responses

Welcome route:

```json
{
  "message": "Welcome to SmartMart API"
}
```

Product list:

```json
{
  "success": true,
  "message": "Success",
  "data": {
    "products": [
      {
        "id": 1,
        "name": "Laptop Pro 14",
        "price": 1299,
        "category": "Electronics",
        "brand": "TechNova",
        "stock": 18,
        "rating": 4.7
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 10,
      "totalItems": 20,
      "totalPages": 2
    }
  }
}
```

Product not found:

```json
{
  "success": false,
  "message": "Product not found"
}
```

## Postman Collection

Import this file into Postman:

```text
postman/SmartMart API Day 1.postman_collection.json
```

## Git Branch Guide

Recommended teaching branches:

| Branch | Purpose |
| --- | --- |
| `01-project-setup` | Initialize package, scripts, folders, and environment file |
| `02-express` | Create the Express server and welcome route |
| `03-routing` | Add API versioning and route files |
| `04-products-api` | Add product data and read endpoints |
| `05-crud` | Add create, update, and delete operations |
| `06-pagination` | Add page and limit query parameters |
| `07-filter-search` | Add category filtering, searching, and sorting |
| `08-error-handler` | Add async handler and global error middleware |
| `09-final` | Final project cleanup and documentation |

## Student Exercises

1. Add a brand filter using `?brand=TechNova`.
2. Add a minimum price filter using `?minPrice=100`.
3. Add a maximum price filter using `?maxPrice=500`.
4. Add a rating filter using `?minRating=4`.
5. Create a categories API endpoint.
6. Improve search to include product brand.
7. Validate stock so it cannot be negative.
8. Validate rating so it must be between 0 and 5.
9. Return `400 Bad Request` for invalid page or limit values.
10. Add a product count endpoint.
11. Add support for sorting by rating.
12. Add support for sorting by stock.
13. Add a reusable query helper function.
14. Add request body examples to the README.
15. Add automated tests for the product API.

## Backend Interview Questions And Answers

1. What is Node.js?
   Node.js is a JavaScript runtime that allows JavaScript to run outside the browser, commonly used for backend servers.

2. What is Express.js?
   Express.js is a lightweight Node.js framework for building web servers and APIs.

3. What is a REST API?
   A REST API exposes resources through URLs and uses HTTP methods such as GET, POST, PUT, and DELETE.

4. What is middleware in Express?
   Middleware is a function that runs during the request-response cycle and can read, modify, or stop requests.

5. What is routing?
   Routing maps HTTP methods and URLs to controller functions.

6. What is a controller?
   A controller contains request handling logic for a route.

7. Why use API versioning?
   API versioning allows changes to be introduced without breaking older clients.

8. What does HTTP status code 200 mean?
   It means the request was successful.

9. What does HTTP status code 201 mean?
   It means a new resource was created successfully.

10. What does HTTP status code 204 mean?
    It means the request succeeded but there is no response body.

11. What does HTTP status code 400 mean?
    It means the client sent invalid data.

12. What does HTTP status code 404 mean?
    It means the requested resource was not found.

13. What does HTTP status code 500 mean?
    It means the server encountered an unexpected error.

14. What is pagination?
    Pagination divides a large result set into smaller pages using values such as page and limit.

15. What is filtering?
    Filtering returns only records that match a condition, such as a category.

16. What is searching?
    Searching returns records that match a text query.

17. What is sorting?
    Sorting changes the order of returned records based on a field.

18. Why should error handling be centralized?
    Centralized error handling keeps controllers cleaner and makes response formats consistent.

19. What is an environment variable?
    An environment variable stores configuration outside the source code.

20. Why should `.env` not be committed?
    It may contain secrets or machine-specific configuration.

21. What is CommonJS?
    CommonJS is the module system that uses `require` and `module.exports`.

22. What is JSON?
    JSON is a lightweight data format commonly used for API requests and responses.

23. Why use `express.json()`?
    It allows Express to parse JSON request bodies.

24. What is an in-memory data store?
    It stores data inside application memory, so data is reset when the server restarts.

25. Why separate routes, controllers, middleware, and data?
    Separation keeps the code easier to read, teach, test, and extend.
