# AMPAN Aura & Co. - E-Commerce Platform

## Project Overview
AMPAN Aura & Co. is a comprehensive full-stack e-commerce web application. It is designed to provide a seamless shopping experience for users while offering robust administrative tools for managing the platform. The project emphasizes secure transactions, role-based access control, file handling, and a scalable API-driven architecture.

## Tech Stack
*   **Frontend:** React.js, React Router DOM
*   **Styling:** CSS, Bootstrap 5
*   **Backend:** Node.js, Express.js
*   **Database:** MongoDB & Mongoose
*   **State Management:** Redux / Redux Toolkit
*   **Authentication & Security:** JSON Web Tokens (JWT), bcrypt (password hashing), Express Session
*   **Payments Processing:** Stripe API (`@stripe/react-stripe-js`)
*   **File Uploads:** Multer (for handling product images)
*   **API Communication:** Axios

## Key Features

### 1. User Authentication & Authorization
*   **Secure Registration & Login:** Users can create accounts and log in securely. Passwords are hashed using bcrypt before being stored in MongoDB.
*   **JWT-Based Sessions:** Upon successful login, the backend issues a JSON Web Token (JWT) which is stored in the frontend's `localStorage` for session management and authenticating protected API requests.
*   **Role-Based Access Control (RBAC):** The system distinguishes between standard `user` and `admin` roles. This controls access to both frontend routes and backend API endpoints.

### 2. Frontend Architecture (React)
*   **Components & Routing:** Utilizes `react-router-dom` to handle navigation across the application.
*   **Protected Routes:** Implemented custom wrapper components (`<ProtectedRoute>` and `<AdminRoute>`) to restrict access to specific views based on authentication status and user roles. For example, unauthenticated users cannot access the checkout process, and non-admins cannot access the dashboard.
*   **Dynamic Navigation:** The `Navbar` component automatically adjusts its links based on the current user's role (e.g., hiding admin links from regular users).
*   **Payment Integration:** Integrated Stripe elements to securely capture card details directly in the frontend component (`Checkout.js`).

### 3. Core E-commerce Functionality (User Facing)
*   **Product Catalog:** Users can browse products, view categories, and interact with a product carousel.
*   **Cart & Wishlist:** Users can add items to a shopping cart or save them to a wishlist for future consideration.
*   **Checkout Flow:** A secure checkout process for completing purchases via Stripe.
*   **Account Management:** Users have a dedicated "My Account" area to manage their details.
*   **Informational Pages:** Includes "About Us", "Help", and "Support" sections to assist visitors.

### 4. Administrative Capabilities (Admin Facing)
*   **Admin Dashboard:** A centralized hub providing an overview of platform metrics and access to management tools.
*   **User Management:** Admins can view and manage registered users through the `UserList` component.
*   **Inventory Management:** Admins have dedicated interfaces (`InventoryManagement`) to add, edit, or remove products from the catalog. Uses `multer` on the backend to accept and store product images.
*   **Customer Support Management:** A specific `AdminSupport` view for handling user inquiries or issues.

### 5. Backend Architecture (Node.js/Express)
*   **RESTful API:** Structured API endpoints handle communication between the React frontend and the MongoDB database.
*   **Schema Design:** MongoDB schemas built using Mongoose are designed to efficiently handle transaction-heavy workloads and complex relationships.
*   **Middleware:** Express middleware is used for request logging, error handling, image parsing (Multer), and verifying JWTs to protect sensitive routes.

## Local Development Setup
1.  **Backend:** Navigate to the `/Backend` directory, run `npm install`, set up environment variables (`.env` file with MongoDB URI, JWT Secret, Stripe Secret Key), and run `node server.js` to start.
2.  **Frontend:** Navigate to the `/Frontend` directory, run `npm install`, ensure the API base URL in `axios` points to the local backend, and run `npm start` to launch the React development server.

## Notable Achievements (For Resume/ATS Highlighting)
*   **Architected a MERN Stack Application:** Demonstrated full-stack capability from database design to UI implementation.
*   **Integrated Third-Party APIs:** Successfully integrated Stripe API for secure payment processing.
*   **Implemented Secure Authentication:** Showcased understanding of modern web security practices using JWT and bcrypt.
*   **Engineered RBAC:** Successfully mapped complex authorization logic to intuitive user interfaces and protected API endpoints.
*   **Managed Complex State & Media:** Handled global state with Redux and binary file uploads via Multer.
