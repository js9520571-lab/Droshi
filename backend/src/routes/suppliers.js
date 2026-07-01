const express = require('express');
const router = express.Router();

// TODO: Implement supplier routes
// GET /api/suppliers - List suppliers
// GET /api/suppliers/:id - Get supplier details
// POST /api/suppliers - Create supplier
// PUT /api/suppliers/:id - Update supplier
// DELETE /api/suppliers/:id - Delete supplier
// POST /api/suppliers/:id/sync - Sync supplier inventory
// GET /api/suppliers/:id/products - Get supplier's products

router.get('/', (req, res) => {
  res.json({ message: 'Suppliers endpoint - to be implemented' });
});

module.exports = router;