const express = require('express');
const router = express.Router();

// TODO: Implement product routes
// GET /api/products - List products (with filters)
// GET /api/products/:id - Get product details
// POST /api/products - Create product
// PUT /api/products/:id - Update product
// DELETE /api/products/:id - Delete product
// POST /api/products/bulk-upload - Bulk upload products
// GET /api/products/merchant/:merchantId - Get merchant's products

router.get('/', (req, res) => {
  res.json({ message: 'Products endpoint - to be implemented' });
});

module.exports = router;