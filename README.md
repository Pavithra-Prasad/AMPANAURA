# Ampan Aura & Co. (AA & Co.) — E-Commerce Web Application

## Project Description
AA & Co. is a full-stack e-commerce web application for a premium beauty and skincare brand. Users can browse products, manage their cart and wishlist, place orders, and manage their accounts. Admins can view, edit, and delete user accounts through a dedicated dashboard.

## Tech Stack
| Layer | Technology |
|-------|-----------|
| **Frontend** | React.js, Bootstrap 5, CSS3, HTML5 |
| **Backend** | Node.js, Express.js |
| **Database** | MongoDB (Mongoose ODM) |
| **Authentication** | bcrypt (password hashing), JWT (session tokens) |
| **API Architecture** | RESTful APIs |

## Features
- **User Authentication**: Register/Login with bcrypt password encryption and JWT tokens
- **Role-Based Access**: Admin and User roles with protected routes
- **Product Browsing**: Categories page with 9 products across 3 sections
- **Shopping Cart**: Add/remove items, quantity tracking (localStorage)
- **Wishlist**: Save favorite products for later
- **Checkout**: Order summary and payment flow
- **My Account**: View/edit profile, delete account (full CRUD)
- **Admin Dashboard**: View all users, inline edit, delete users
- **Help & Support**: Contact form with client-side validation
- **Responsive Design**: Mobile-friendly UI with hamburger menu

## Pages (12 Total)
1. Login (`/`)
2. Register (`/register`)
3. Home (`/home`)
4. Categories (`/categories`)
5. Cart (`/cart`)
6. Wishlist (`/wishlist`)
7. About Us (`/about`)
8. Help (`/help`)
9. My Account (`/myaccount`)
10. Checkout (`/checkout`)
11. Logout (`/logout`)
12. Admin Users (`/users`)

## Setup Instructions

### Prerequisites
- Node.js (v16+)
- MongoDB (running locally or Atlas URI)

### Backend Setup
```bash
cd Backend
npm install
# Create .env file with:
# PORT=5001
# DB_URI=mongodb://localhost:27017/webd
# JWT_SECRET=mySuperSecretKey
node server.js
```

### Frontend Setup
```bash
cd Frontend
npm install
npm start
```
The app runs at `http://localhost:3000`

## API Endpoints
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/users/register` | Register new user | Public |
| POST | `/api/users/login` | Login user | Public |
| GET | `/api/users/:id` | Get user by ID | Token |
| PUT | `/api/users/:id` | Update user profile | Token |
| DELETE | `/api/users/:id` | Delete user | Admin |
| GET | `/api/users/admin/users` | List all users | Admin |

## Team
Ampan Aura & Co. Group Project — Web Design Course

## License
This project is for educational purposes only.
