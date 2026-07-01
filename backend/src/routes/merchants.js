const express = require('express');
const router = express.Router();

// TODO: Implement merchant routes
// GET /api/merchants/:id - Get merchant details
// POST /api/merchants - Create merchant
// PUT /api/merchants/:id - Update merchant
// DELETE /api/merchants/:id - Delete merchant
// GET /api/merchants/:id/suppliers - Get merchant's suppliers
// POST /api/merchants/:id/suppliers - Connect supplier to merchant

router.get('/:id', (req, res) => {
  res.json({ message: 'Merchant endpoint - to be implemented' });
});

module.exports = router;