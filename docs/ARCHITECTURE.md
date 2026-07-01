# Droshi Architecture

## System Overview

```
┌─────────────────────────────────────────────────────────────┐
│                    Merchants Dashboard                       │
│                   (React Frontend)                           │
└────────────────┬────────────────────────────────────────────┘
                 │
                 │ HTTP/WebSocket
                 │
┌────────────────▼────────────────────────────────────────────┐
│                    Express.js API Server                     │
│  ┌──────────────┬──────────────┬──────────────┐             │
│  │ Auth Routes  │ Product Mgmt  │ Order Mgmt   │ ...         │
│  └──────────────┴──────────────┴──────────────┘             │
└────────────────┬────────────────────────────────────────────┘
                 │
                 │ TCP Connection
                 │
┌────────────────▼────────────────────────────────────────────┐
│                    PostgreSQL Database                       │
│  ┌──────────────────────────────────────────────────────┐   │
│  │ Users │ Merchants │ Suppliers │ Products │ Orders ... │   │
│  └──────────────────────────────────────────────────────┘   │
└──────────────────────────────────────────────────────────────┘
```

## Core Components

### 1. Backend API (Express.js)
- **Port**: 3001
- **Features**: 
  - RESTful API endpoints
  - JWT authentication
  - Real-time updates via Socket.io
  - Supplier API integration

### 2. Frontend (React)
- **Port**: 3000
- **Pages**:
  - Dashboard: Overview of orders and sales
  - Products: Manage product catalog
  - Orders: Track and manage orders
  - Suppliers: Manage supplier connections
  - Customers: View customer data
  - Analytics: Sales reports and metrics

### 3. Database (PostgreSQL)
- **Purpose**: Central data store
- **Tables**: Users, Merchants, Suppliers, Products, Orders, Customers, Inventory

## Data Flow

### Order Processing Flow
1. Customer places order on merchant store
2. Order created in database with status "pending"
3. Merchant reviews order in dashboard
4. Merchant confirms order → API sends to supplier
5. Supplier confirms → Order status "confirmed"
6. Supplier ships → Order status "shipped" + tracking number
7. Customer receives → Order status "delivered"

### Inventory Sync Flow
1. Supplier's inventory changes
2. Webhook from supplier API triggers sync
3. System updates product stock levels
4. Inventory alerts sent if stock below reorder level
5. Dashboard displays updated availability

### Payment Flow
1. Customer pays through merchant store
2. Payment processed by Stripe
3. Order marked as "paid"
4. Funds held until order shipped
5. Payout to merchant minus commission

## Scalability Considerations

- **Database**: Use connection pooling, implement caching
- **API**: Horizontal scaling behind load balancer
- **Frontend**: CDN distribution
- **Real-time**: Websocket server scaling
- **Storage**: S3 for product images

## Security Measures

- JWT token-based authentication
- Password hashing with bcrypt
- HTTPS/TLS encryption
- CORS protection
- Input validation and sanitization
- SQL injection prevention via prepared statements
- Rate limiting on API endpoints