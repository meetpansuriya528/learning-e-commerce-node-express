# E-Commerce Backend

A modular RESTful backend API for an e-commerce platform built with **Node.js (ES Modules)**, **Express 5**, **Prisma 6**, and **PostgreSQL**, featuring JWT authentication, role-based authorization, input validation, and structured JSON error handling.

## Tech Stack

- **Runtime:** Node.js (ES Modules)
- **Framework:** Express `^5.3.0`
- **ORM & Database:** Prisma `^6.19.3` with PostgreSQL
- **Authentication:** JSON Web Tokens (`jsonwebtoken`) & password hashing (`bcrypt`)
- **Environment Config:** `dotenv`

## Project Structure

```text
E-Commerce-Backend/
├── Modules/
│   ├── auth/
│   │   ├── auth.controller.js   # Request validation & HTTP responses for auth
│   │   ├── auth.middleware.js   # JWT authentication & role authorization
│   │   ├── auth.routes.js       # /auth route definitions
│   │   └── auth.service.js      # Auth business logic & Prisma queries
│   ├── product/
│   │   ├── product.controller.js # Product validation, filtering & pagination
│   │   ├── product.routes.js     # /products route definitions
│   │   └── product.service.js    # Product Prisma queries & error mapping
│   └── purchases/
│       ├── purchase.controller.js # Purchase input validation
│       ├── purchase.routes.js     # /purchase route definitions
│       └── purchase.service.js    # Purchase creation & price calculation
├── prisma/
│   ├── migrations/              # Prisma database migrations
│   └── schema.prisma            # PostgreSQL data models (user, product, Purchase)
├── prisma.js                    # Shared PrismaClient instance
├── server.js                    # Express app, route mounting & global JSON error/404 handlers
└── package.json
```

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Create a `.env` file in the root directory with:

```env
PORT=3001
DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/e-commerce?schema=ec"
JWT_SECRET="your-jwt-secret"
JWT_EXPIRES_IN="1d"
```

### 3. Set up the database

```bash
npx prisma generate
npx prisma migrate dev
```

### 4. Run the server

```bash
npm run dev
```

The server starts on `http://localhost:3001` (or `3000` if `PORT` is not set).

## Database Models

Defined in `prisma/schema.prisma`:

- **`user`**: `id`, `email` (unique), `password` (hashed), `role` (default `"user"`), `purchase` relation
- **`product`**: `id`, `name`, `price`, `description`, `purchase` relation
- **`Purchase`**: `id`, `userId`, `productId`, `quantity`, `totalPrice`, relations to `user` and `product`

## API Endpoints

Protected routes require an `Authorization` header:

```text
Authorization: Bearer <your-jwt-token>
```

### Auth (`/auth`)

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/auth/register` | Public | Register a customer (`role: "user"`) with `email` and `password` (min 6 chars). Returns `{ id, email, role }`. |
| `POST` | `/auth/create-admin` | Admin | Create a new `admin` account (`email`, `password` min 6 chars). |
| `POST` | `/auth/login` | Public | Authenticate user and receive a JWT token. |

### Products (`/products`)

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/products` | Admin | Create a new product (`name`, positive `price`, `description`). |
| `GET` | `/products` | Authenticated | List products with optional filters (`?name=`, `?description=`, `?price=`) and pagination (`?skip=0&take=100`, `take` clamped `1..100`), returning `{ products, totalCount }`. |
| `GET` | `/products/:id` | Authenticated | Get a single product by positive integer ID. |
| `PUT` | `/products/:id` | Admin | Partially update a product (`name`, positive `price`, and/or `description`). |
| `DELETE` | `/products/:id` | Admin | Delete a product by ID (`409` if the product has existing purchases). |

### Purchases (`/purchase`)

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/purchase` | Authenticated | Create a purchase with positive integer `productId` and `quantity`; calculates `totalPrice` from the product's current price. |

## Error Handling

All responses—including `404 Route not found` and `400 Invalid JSON payload`—are returned as JSON (`{ message, data? }`).
