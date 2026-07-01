# Droshi Database Schema

## Overview
The Droshi platform uses PostgreSQL with the following core entities:

## Tables

### Users
Stores user account information for all platform users.
- **Columns**: id, email, password_hash, first_name, last_name, user_type, is_verified, created_at, updated_at
- **Relationships**: One-to-One with Merchants, Suppliers

### Merchants
Stores information about merchant stores.
- **Columns**: id, user_id, store_name, store_slug, description, logo_url, commission_rate, status, created_at, updated_at
- **Relationships**: One-to-Many with Products, Orders, Suppliers (via merchant_suppliers)

### Suppliers
Stores information about suppliers.
- **Columns**: id, user_id, company_name, contact_person, api_key, api_endpoint, status, created_at, updated_at
- **Relationships**: One-to-Many with Products, Orders, Inventories

### Products
Stores product information listed by merchants.
- **Columns**: id, merchant_id, supplier_id, sku, name, description, retail_price, supplier_cost, stock_quantity, created_at, updated_at
- **Relationships**: Many-to-One with Merchants, Suppliers; One-to-Many with OrderItems

### Customers
Stores customer information.
- **Columns**: id, email, phone, first_name, last_name, address info, total_orders, total_spent, created_at, updated_at

### Orders
Stores order records.
- **Columns**: id, merchant_id, supplier_id, customer_email, order_number, status, total_amount, supplier_cost, payment_status, created_at, updated_at
- **Relationships**: One-to-Many with OrderItems

### OrderItems
Stores individual items within orders.
- **Columns**: id, order_id, product_id, quantity, unit_price, subtotal
- **Relationships**: Many-to-One with Orders, Products

### Inventory
Tracks stock levels for each product from suppliers.
- **Columns**: id, product_id, supplier_id, stock_level, reorder_level, last_sync, created_at, updated_at
- **Relationships**: One-to-One with Products

### MerchantSuppliers
Junction table for many-to-many relationship between merchants and suppliers.
- **Columns**: id, merchant_id, supplier_id, connection_status, created_at

## Key Indexes
- Users: email
- Products: merchant_id, supplier_id
- Orders: merchant_id, status
- OrderItems: order_id
- Inventory: product_id