# ShopEZ — MERN Stack E-commerce Application

A full-featured e-commerce platform built with MongoDB, Express.js, React.js, and Node.js.

## Tech Stack
- **Frontend:** React.js, React Router, Bootstrap, Axios
- **Backend:** Node.js, Express.js
- **Database:** MongoDB with Mongoose
- **Auth:** JWT + bcryptjs

## Features

**User Module:** Registration, Login, JWT Auth, Profile, Product Browsing & Search, Product Details, Cart (add/remove/update), Checkout, Order History.

**Admin Module:** Admin Login (role-based), Dashboard with sales stats, Product CRUD, Category CRUD, Order Management, User Management.

## Folder Structure

```
ShopEZ/
├── backend/
│   ├── config/        # DB connection
│   ├── controllers/    # Route logic
│   ├── models/         # Mongoose schemas
│   ├── routes/          # Express routers
│   ├── middleware/      # Auth, admin, error handling
│   ├── utils/           # Token generator, validators
│   └── server.js
└── frontend/
    └── src/
        ├── components/  # Navbar, Footer, ProductCard
        ├── pages/        # Home, Login, Cart, Admin pages, etc.
        ├── context/      # Auth & Cart context
        ├── services/     # Axios API calls
        └── routes/       # Protected/Admin route guards
```

## Setup Instructions

### 1. Backend
```bash
cd backend
npm install
cp .env.example .env   # then fill in MONGO_URI and JWT_SECRET
npm run dev             # starts on http://localhost:5000
```

### 2. Frontend
```bash
cd frontend
npm install
cp .env.example .env
npm start                # starts on http://localhost:3000
```

### 3. Create an Admin User
Register a normal user via the app, then manually update that user's `role` field to `"admin"` in MongoDB (via MongoDB Compass or the `mongo` shell):
```js
db.users.updateOne({ email: "admin@example.com" }, { $set: { role: "admin" } })
```

## API Overview

| Method | Endpoint | Access |
|---|---|---|
| POST | /api/auth/register | Public |
| POST | /api/auth/login | Public |
| GET/PUT | /api/users/profile | Private |
| GET | /api/products | Public |
| GET | /api/products/:id | Public |
| POST/PUT/DELETE | /api/products/:id | Admin |
| GET | /api/categories | Public |
| POST/PUT/DELETE | /api/categories/:id | Admin |
| GET/POST | /api/cart | Private |
| PUT/DELETE | /api/cart/:productId | Private |
| POST | /api/orders | Private |
| GET | /api/orders/my-orders | Private |
| GET | /api/orders | Admin |
| PUT | /api/orders/:id/status | Admin |
| GET | /api/admin/stats | Admin |

Import the routes above into Postman using the base URL `http://localhost:5000/api` to test each endpoint.

## Notes
- All passwords are hashed with bcryptjs before storage.
- JWT token is stored in `localStorage` on the frontend and attached automatically to Axios requests.
- Stock is validated and decremented at checkout.
