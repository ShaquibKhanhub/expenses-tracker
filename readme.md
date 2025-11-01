# 💰 Expense Tracker Application

**Date:** 30.10.2025  
**Candidate:** Md Shaquib Khan  

---

## 📋 Overview

This project is a **full-stack Expense Tracker Application** built as part of a machine test for **EGC India**.  
The application allows users to manage their income and expenses, visualize financial data, and apply filters for detailed tracking.

---

## 🧠 Objective

Develop an expense tracker that provides users with a simple and intuitive interface to:
- Add, view, and delete transactions
- Categorize income and expenses
- Filter records by type, category, and date
- View visual summaries via charts

---

## ⚙️ Tech Stack

### 🖥 Frontend
- **React.js**
- **Redux Toolkit** (for state management)
- **Tailwind CSS** (for styling)
- **Recharts** (for visualization)

### 🖥 Backend
- **Node.js** + **Express.js**
- **MongoDB** + **Mongoose**

---

## 🧩 Features

### 🪙 Backend
- RESTful API with Express and MongoDB
- CRUD operations for transactions
- Filtering by type, category, and date range
- Proper validation and error handling
- Structured controllers and routes

### 🧭 Frontend
- Dashboard view for all transactions
- Add new income or expense
- Type-based and category-based filtering
- Date range filter
- Dynamic charts for income vs. expenses
- Dark mode UI
- Responsive design for all devices

---

## 🚀 Installation Guide

### 1️⃣ Clone the repository
```bash
git clone https://github.com/ShaquibKhanhub/expenses-tracker.git
cd expenses-tracker
2️⃣ Setup Backend
cd backend
npm install


Create a .env file inside backend:

MONGO_URI=your_mongodb_connection_string
PORT=5000


Run the backend:

npm start


The backend will start on http://localhost:5000.

3️⃣ Setup Frontend
cd ../frontend
npm install
npm run dev


The frontend will start on http://localhost:5173.

🧮 API Endpoints
Method	Endpoint	Description
POST	/api/transactions	Add a new transaction
GET	/api/transactions	Get all transactions (supports filters)
PUT	/api/transactions/:id	Update a transaction
DELETE	/api/transactions/:id	Delete a transaction

Filter Parameters (Query)

type → income or expense

category → e.g. Food, Salary

startDate & endDate → date range

📊 Screenshots (Features Overview)

✅ Add Transaction (Modal Form)

✅ Filter by Type, Category, and Date

✅ Income vs Expense Chart

✅ Dark/Light Mode