const express = require('express');
const router = express.Router();

// TODO: Implement inventory routes
// GET /api/inventory - List inventory
// GET /api/inventory/:productId - Get product inventory
// PUT /api/inventory/:productId - Update inventory
// POST /api/inventory/sync - Sync all supplier inventories
// GET /api/inventory/low-stock - Get low stock products

router.get('/', (req, res) => {
  res.json({ message: 'Inventory endpoint - to be implemented' });
});

module.exports = router;