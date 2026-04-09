const express = require('express');
const router = express.Router();
const {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  patchProduct,
  deleteProduct,
  bulkDeleteProducts,
} = require('../controllers/product.controller');
const { validateProduct, validateObjectId } = require('../middleware/validate.middleware.js');

// Collection routes
router
  .route('/')
  .get(getAllProducts)           // GET    /api/products
  .post(validateProduct, createProduct)   // POST   /api/products
  .delete(bulkDeleteProducts);  // DELETE /api/products  (bulk)

// Single resource routes
router
  .route('/:id')
  .get(validateObjectId, getProductById)           // GET    /api/products/:id
  .put(validateObjectId, validateProduct, updateProduct)  // PUT    /api/products/:id
  .patch(validateObjectId, patchProduct)           // PATCH  /api/products/:id
  .delete(validateObjectId, deleteProduct);        // DELETE /api/products/:id

module.exports = router;
