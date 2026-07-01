# Droshi API Documentation

## Base URL
`http://localhost:3001/api`

## Authentication
All protected endpoints require a JWT token in the `Authorization` header:
```
Authorization: Bearer <token>
```

## Endpoints

### Authentication

#### Register
```
POST /auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password",
  "first_name": "John",
  "last_name": "Doe",
  "user_type": "merchant"
}
```

#### Login
```
POST /auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password"
}
```

### Merchants

#### Get Merchant Details
```
GET /merchants/:id
```

#### Create Merchant
```
POST /merchants
Content-Type: application/json

{
  "store_name": "My Store",
  "description": "Store description",
  "website": "https://example.com"
}
```

#### Update Merchant
```
PUT /merchants/:id
Content-Type: application/json

{
  "store_name": "Updated Store Name",
  "commission_rate": 15.00
}
```

### Products

#### List Products
```
GET /products?page=1&limit=20&category=electronics
```

#### Get Product Details
```
GET /products/:id
```

#### Create Product
```
POST /products
Content-Type: application/json

{
  "name": "Product Name",
  "sku": "SKU123",
  "description": "Product description",
  "retail_price": 99.99,
  "supplier_cost": 50.00,
  "supplier_id": 1
}
```

### Orders

#### List Orders
```
GET /orders?status=pending&merchant_id=1
```

#### Get Order Details
```
GET /orders/:id
```

#### Create Order
```
POST /orders
Content-Type: application/json

{
  "merchant_id": 1,
  "customer_email": "customer@example.com",
  "items": [
    {
      "product_id": 1,
      "quantity": 2
    }
  ],
  "shipping_address": "123 Main St"
}
```

#### Update Order Status
```
PUT /orders/:id
Content-Type: application/json

{
  "status": "shipped",
  "tracking_number": "TRACK123"
}
```

### Inventory

#### Get Inventory
```
GET /inventory/:product_id
```

#### Sync Supplier Inventory
```
POST /inventory/sync?supplier_id=1
```

#### Get Low Stock Products
```
GET /inventory/low-stock?merchant_id=1
```

## Error Responses

All error responses follow this format:
```json
{
  "error": "Error message",
  "status": 400
}
```

## Status Codes
- 200: Success
- 201: Created
- 400: Bad Request
- 401: Unauthorized
- 403: Forbidden
- 404: Not Found
- 500: Internal Server Error