# ShoppyGlobe Backend API

A fully functional backend API for an e-commerce application built using Node.js, Express, and MongoDB. This project includes product management, cart functionality, and secure user authentication using JWT.

---

##  Features

*  User Authentication (JWT)
*  Product APIs (Fetch all & single product)
*  Cart Management (Add, Update, Delete)
*  MongoDB Integration
*  Protected Routes using Middleware
*  RESTful API structure

---

## Tech Stack

* Node.js
* Express.js
* MongoDB
* Mongoose
* JSON Web Token (JWT)
* Bcrypt.js

---

##  Base URL

```
http://localhost:5000/api
```

---

## Authentication APIs

### Register User

**POST** `/api/register`

```json
{
  "name": "Joy",
  "email": "joy@test.com",
  "password": "123456"
}
```

---

### Login User

**POST** `/api/login`

```json
{
  "email": "joy@test.com",
  "password": "123456"
}
```

**Response:**

```json
{
  "token": "YOUR_JWT_TOKEN"
}
```

---

## Product APIs

### Get All Products

**GET** `/api/products`

---

### Get Single Product

**GET** `/api/products/:id`

---

## Cart APIs (Protected)

 Requires Header:

```
Authorization: Bearer YOUR_TOKEN
```

---

### Get Cart Items

**GET** `/api/cart`

---

### Add to Cart

**POST** `/api/cart`

```json
{
  "productId": "PRODUCT_ID",
  "quantity": 2
}
```

---

### Update Cart Item

**PUT** `/api/cart/:id`

```json
{
  "quantity": 5
}
```

---

### Delete Cart Item

**DELETE** `/api/cart/:id`

---

## Database Collections

* Products
* Cart
* Users

---

## Installation & Setup

### 1. Clone the Repository

```
git clone https://github.com/mcajoydeb/shoppy-globe-api.git
cd shoppy-globe-api
```

---

### 2. Install Dependencies

```
npm install
```

---

### 3. Create .env File

```
MONGO_URI=mongodb://127.0.0.1:27017/shoppyglobe
JWT_SECRET=secretkey
```

---

### 4. Run Server

```
node server.js
```

---

##  API Testing

Use tools like:

* ThunderClient
* Postman

Test all endpoints with proper headers and body.

---

## Screenshots

Include:

* API responses (Auth, Products, Cart)
* MongoDB collections (Products, Cart, Users)

---

## Security

* Passwords are hashed using bcrypt
* JWT used for authentication
* Protected routes for cart operations

---

## Project Structure

```
models/
routes/
middleware/
server.js
package.json
README.md
```

---

##  Author

**Joy Deb**

* GitHub: https://github.com/mcajoydeb

---

## Final Note

This project demonstrates a complete backend system with authentication and database integration, suitable for real-world applications and technical assessments.
