# Droshi - Drop Shipping Platform

A comprehensive drop shipping e-commerce platform that connects merchants with suppliers, automates order fulfillment, and manages inventory across multiple supplier networks.

## Features

- **Merchant Dashboard**: Manage products, orders, and supplier relationships
- **Supplier Integration**: Connect with multiple suppliers and sync inventory
- **Order Management**: Automated order processing and fulfillment tracking
- **Product Catalog**: Add, update, and manage drop shipped products
- **Customer Management**: Track customer orders and history
- **Real-time Inventory**: Live stock updates from suppliers
- **Commission & Pricing**: Set markup and manage supplier pricing
- **Analytics & Reports**: Track sales, revenue, and performance metrics

## Tech Stack

- **Backend**: Node.js + Express.js
- **Frontend**: React + TypeScript
- **Database**: PostgreSQL
- **API**: RESTful API with JWT authentication
- **Real-time**: Socket.io for live updates
- **Deployment**: Docker + Docker Compose

## Quick Start

### Prerequisites
- Node.js 18+
- PostgreSQL 14+
- Docker (optional)

### Installation

```bash
# Clone the repository
git clone https://github.com/js9520571-lab/Droshi.git
cd Droshi

# Install dependencies
npm install

# Set up environment
cp .env.example .env

# Initialize database
npm run migrate

# Start development server
npm run dev
```

### Project Structure

```
Droshi/
├── backend/              # Express.js server
├── frontend/             # React dashboard
├── database/             # Migrations and schemas
├── docs/                 # Documentation
├── docker-compose.yml    # Local development setup
└── README.md
```

## API Documentation

See `/docs/API.md` for complete API reference.

## Database Schema

See `/docs/DATABASE.md` for schema details.

## Contributing

See `CONTRIBUTING.md` for development guidelines.

## License

MIT