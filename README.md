# 🛒 MERN E-commerce Web Application

A full-stack **E-commerce Web Application** built using **Next.js, Node.js, Express, and MongoDB**.
This project replicates a real-world shopping platform with complete user and admin functionalities.

---

## 📖 Project Overview

This application allows users to browse products, add them to cart, place orders, and manage their accounts.
It also includes a fully functional **Admin Dashboard** to manage products, users, and orders.

---

## 🚀 Features

### 👤 User Features

* User Signup & Login (JWT Authentication)
* OTP-based Email Verification (Signup)
* Browse Products & View Details
* Add to Cart & Update Quantity
* Place Orders & View Order History
* Product Reviews & Ratings
* Contact 

---

### 🧑‍💼 Admin Features

* Admin Login & Dashboard
* Product Management (Create, Update, Delete)
* Order Management (Update Status / Cancel)
* User Management
* Dashboard Analytics
* Review Management
* Contact (Views query + Reply)

---

## 🔄 User Flow

1. User Signup → OTP Verification
2. Login → JWT Authentication
3. Browse Products
4. Add to Cart with payment system (COD & Online Payment)
5. Place Order
6. View Order History

---

## 🧑‍💼 Admin Flow

1. Admin Login
2. Add / Update / Delete Products
3. Manage Orders
4. Manage Users
5. View Dashboard Analytics
6. Manage Reviews
7. Contact Manage

---

## 🔐 Security Features

* JWT Authentication with HTTP-only Cookies
* Password Hashing using bcrypt
* API Rate Limiting (Prevent Brute Force Attacks)
* Secure Headers using Helmet
* Input Validation (Frontend + Backend)

---

## ⚙️ Tech Stack

### Frontend

* Next.js (App Router)
* React.js
* Tailwind CSS
* Axios

### Backend

* Node.js
* Express.js
* MongoDB (Mongoose)

### Tools & Integrations

* Cloudinary (Image Upload)
* Multer (File Handling)
* Razorpay (Payment Integration)

---

## 📁 Project Structure

```
mern-ecommerce-project
│
├── frontend/        # Next.js Application
│
├── backend/         # Node.js + Express API
│   ├── controllers
│   ├── services
│   ├── models
│   ├── routes
│   ├── middlewares
│
└── README.md
```

---

## ⚡ Installation & Setup

### 1️⃣ Clone Repository

```
git clone https://github.com/thummarprinsi/Full-stack-E-commerce-Web-Application.git
```

---

### 2️⃣ Install Dependencies

```
cd frontend
npm install

cd ../backend
npm install
```

---

### 3️⃣ Environment Variables

#### Backend (.env)

```
PORT=5000
MONGO_URI=your_mongodb_connection
JWT_SECRET=your_secret

RAZORPAY_KEY_ID=your_key
RAZORPAY_KEY_SECRET=your_secret

EMAIL_USER=your_email
EMAIL_PASS=your_password


CLOUDINARY_CLOUD_NAME=your_name
CLOUDINARY_API_KEY=your_key
CLOUDINARY_API_SECRET=your_secret
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

#### Frontend (.env.local)

```
NEXT_PUBLIC_API_URL=http://localhost:5000/api
NEXT_PUBLIC_RAZORPAY_KEY=your_key
```

---

## ▶️ Run Project

### Backend

```
cd backend
npm run dev
```

### Frontend

```
cd frontend
npm run dev
```

---

## 🌐 API Highlights

* `POST /api/auth/signup` → Register User (OTP Verification)
* `POST /api/auth/login` → Login User
* `GET /api/products` → Get All Products
* `POST /api/cart` → Add to Cart
* `POST /api/orders` → Place Order
* `POST /api/reviews` → Add Review



---

## 🧠 Learnings

* Built scalable backend using Controller-Service-Model architecture
* Implemented secure authentication with JWT & cookies
* Integrated payment gateway (Razorpay)
* Applied security practices like rate limiting & helmet
* Developed full-stack application with real-world features

---

## 🔗 Live Demo

* https://full-stack-e-commerce-web-applicati-iota.vercel.app

---

## 👨‍💻 Author

* Prinsi Thummar
* GitHub: https://github.com/thummarprinsi

---

## ⭐ Conclusion

This project demonstrates a **E-commerce Web Application** built using **Next.js, Node.js, Express, and MongoDB** with production-level features, making it suitable for real-world applications and technical interviews.
