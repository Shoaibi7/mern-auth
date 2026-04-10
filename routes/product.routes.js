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
const { protect, admin } = require('../middleware/auth.middleware');

// Collection routes
router
  .route('/')
  .get(getAllProducts)
  .post(protect, admin, validateProduct, createProduct)
  .delete(protect, admin, bulkDeleteProducts);

// Single resource routes
router
  .route('/:id')
  .get(validateObjectId, getProductById)
  .put(protect, admin, validateObjectId, validateProduct, updateProduct)
  .patch(protect, admin, validateObjectId, patchProduct)
  .delete(protect, admin, validateObjectId, deleteProduct);

module.exports = router;
