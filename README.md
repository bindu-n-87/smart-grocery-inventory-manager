# Smart Grocery Inventory Manager

## Project Overview

Smart Grocery Inventory Manager is a full-stack MERN application designed to help users efficiently manage grocery inventory. It allows users to track items, manage stock quantities, monitor expiry dates, and receive intelligent alerts for low stock and near-expiry products. The system also provides analytics through a dashboard with charts.

This project demonstrates real-world full-stack development skills including authentication, CRUD operations, state management, REST API design, and data visualization.

---

## Problem Statement

In daily life, managing grocery items manually often leads to:
- Wastage due to expired products
- Stock shortages due to poor tracking
- Lack of visibility on inventory status
- Inefficient shopping planning

This application solves these issues by providing a centralized digital inventory system.

---

## Features

- User authentication using JWT
- Secure login and registration system
- Add, update, and delete grocery items
- Increase and decrease item quantity
- Low stock detection based on minimum threshold
- Expiry date tracking with alerts
- Search functionality for items
- Category-based filtering
- Analytics dashboard with charts
- Responsive and clean UI

---

## Tech Stack

Frontend:
- React.js
- Axios
- Recharts

Backend:
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication

---

## Project Architecture

Frontend:
- React components for UI
- Dashboard for analytics
- Inventory table for CRUD operations
- Add item form
- API service layer for backend communication

Backend:
- Express server
- REST APIs for authentication and inventory management
- JWT middleware for route protection
- Controllers for business logic
- MongoDB database integration

Database:
- Users collection for authentication
- Grocery items collection for inventory data

---

## Workflow

User Authentication → Dashboard → Add Grocery Items → Manage Inventory → Update Stock → Track Expiry → View Analytics

---

## Folder Structure

Smart-Grocery-Inventory-Manager/
├── client/
│   ├── src/
│   ├── components/
│   ├── pages/
│   ├── services/
│   └── package.json
│
├── server/
│   ├── models/
│   ├── routes/
│   ├── controllers/
│   ├── middleware/
│   ├── config/
│   └── package.json
│
├── README.md
├── .gitignore
└── .env.example

---

## Installation Guide

### Prerequisites
- Node.js installed
- MongoDB database setup

---

### Backend Setup

```bash
cd server
npm install
npm start
```
---

### Frontend Setup

- cd client
- npm install
- npm start
- API Endpoints
---


### Authentication:

- POST /api/auth/register
- POST /api/auth/login
---

### Grocery Items:

- GET /api/groceries
- POST /api/groceries
- PUT /api/groceries/:id
- DELETE /api/groceries/:id
---

### Features in Detail

Inventory Management

- Users can add grocery items with quantity, category, unit, minimum stock level, and expiry date.

Smart Alerts
- Low stock alert when quantity falls below minimum stock
- Expiry alert when items are near expiration date
- Dashboard Analytics

Visual representation of inventory data using charts:
- Stock status distribution
- Category-wise item breakdown
---

### Learning Outcomes

- Full-stack MERN development
- REST API design and integration
- JWT authentication system
- CRUD operations with MongoDB
- State management in React
- Data visualization using charts
- Building real-world SaaS-style dashboards
---

### Future Improvements
- Role-based access control (Admin/User)
- Barcode scanning for items
- Mobile responsive PWA version
- Email alerts for low stock and expiry
- Deployment on cloud platforms
---