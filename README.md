
# Bookly
Online Bookstore
=======
# 📚 BookStore — MERN Full-Stack Application

A full-featured online bookstore built with the **MERN stack** (MongoDB, Express, React, Node.js). Features a sleek storefront, shopping cart, user authentication, and a full admin dashboard.

---

## ✨ Features

### 🛍️ Customer-Facing
- **Storefront** — Responsive book grid with a dynamic hero section
- **Book Details** — Dedicated page for each book with full info
- **Shopping Cart** — Slide-out cart with quantity management and total calculation
- **Checkout** — Order placement flow with order summary
- **Authentication** — Register & login with JWT-based sessions

### 🛠️ Admin Dashboard (`/admin`)
- **Inventory Management** — Add, edit, and delete books
- **Order Management** — View and manage all customer orders
- **User Management** — View all registered users

---

## 🖥️ Tech Stack

| Layer      | Technology                                      |
|------------|-------------------------------------------------|
| Frontend   | React 18, Vite, React Router v6, TailwindCSS   |
| Backend    | Node.js, Express.js                             |
| Database   | MongoDB with Mongoose ODM                       |
| Auth       | JWT (JSON Web Tokens), bcryptjs                 |
| HTTP Client| Axios                                           |
| Icons      | Lucide React                                    |

---

## 📁 Project Structure

```
bookstore-app/
├── backend/
│   ├── middleware/         # Auth middleware (JWT verification)
│   ├── models/
│   │   ├── Book.js         # Book schema
│   │   ├── Order.js        # Order schema
│   │   └── User.js         # User schema
│   ├── routes/
│   │   ├── books.js        # CRUD API for books
│   │   ├── orders.js       # Order placement & management
│   │   └── users.js        # Registration, login, user listing
│   ├── seed.js             # Database seeder script
│   └── server.js           # Express app entry point
│
└── frontend/
    └── src/
        ├── components/
        │   ├── BookCard.jsx
        │   ├── Cart.jsx
        │   ├── Footer.jsx
        │   ├── HeroSection.jsx
        │   └── Navbar.jsx
        ├── context/
        │   └── AuthContext.jsx  # Global auth state
        ├── pages/
        │   ├── AdminInventory.jsx
        │   ├── AdminLayout.jsx
        │   ├── AdminOrders.jsx
        │   ├── AdminUsers.jsx
        │   ├── BookDetails.jsx
        │   ├── Checkout.jsx
        │   ├── Login.jsx
        │   ├── Register.jsx
        │   └── Storefront.jsx
        └── App.jsx
```

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) v16+
- [MongoDB](https://www.mongodb.com/) running locally or a MongoDB Atlas connection string

---

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/bookstore-app.git
cd bookstore-app
```

---

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the `backend/` directory:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/bookstore
JWT_SECRET=your_super_secret_key
```

Start the backend server:

```bash
npm run dev
```

> Server runs at `http://localhost:5000`

**Optional:** Seed the database with sample books:

```bash
node seed.js
```

---

### 3. Frontend Setup

```bash
cd ../frontend
npm install
npm run dev
```

> App runs at `http://localhost:5173`

---

## 🔌 API Endpoints

### Books
| Method | Endpoint              | Description         |
|--------|-----------------------|---------------------|
| GET    | `/api/books`          | Get all books       |
| GET    | `/api/books/:id`      | Get a single book   |
| POST   | `/api/books`          | Add a new book      |
| PUT    | `/api/books/:id`      | Update a book       |
| DELETE | `/api/books/:id`      | Delete a book       |

### Users
| Method | Endpoint              | Description             |
|--------|-----------------------|-------------------------|
| POST   | `/api/users/register` | Register a new user     |
| POST   | `/api/users/login`    | Login & receive JWT     |
| GET    | `/api/users`          | Get all users (admin)   |

### Orders
| Method | Endpoint              | Description             |
|--------|-----------------------|-------------------------|
| POST   | `/api/orders`         | Place a new order       |
| GET    | `/api/orders`         | Get all orders (admin)  |

---

## 🔐 Authentication

- Passwords are hashed using **bcryptjs** before storing in MongoDB.
- On login, a **JWT** is issued and stored client-side.
- Protected routes (admin actions) require a valid JWT in the `Authorization` header.

---

## 📜 License

This project is open source and available under the [MIT License](LICENSE).

---

> Built with ❤️ using the MERN stack.

