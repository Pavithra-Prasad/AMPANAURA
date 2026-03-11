/**
 * App Component - Main application entry point
 * Sets up React Router with all page routes.
 * Uses ProtectedRoute for authenticated pages and AdminRoute for admin-only pages.
 * Navbar dynamically shows admin or user links based on the logged-in user's role.
 */
import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Route, Routes, Link, useLocation } from 'react-router-dom';
import Login from './components/Login';
import Register from './components/Register';
import Home from './components/Home';
import Categories from './components/Categories';
import Cart from './components/Cart';
import Wishlist from './components/Wishlist';
import About from './components/About';
import Help from './components/Help';
import MyAccount from './components/MyAccount';
import Checkout from './components/Checkout';
import Logout from './components/Logout';
import UserList from './components/UserList';
import AdminDashboard from './components/AdminDashboard';
import InventoryManagement from './components/InventoryManagement';
import AdminSupport from './components/AdminSupport';
import Footer from './components/Footer';
import { ProtectedRoute, AdminRoute } from './components/ProtectedRoute';
import './App.css';

/** Navbar component that changes links based on user role */
function Navbar() {
  const [user, setUser] = useState(null);
  const location = useLocation();

  // Re-check user on every route change (handles login/logout)
  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    setUser(storedUser ? JSON.parse(storedUser) : null);
  }, [location]);

  const isAdmin = user && user.role === 'admin';

  return (
    <nav className="app-navbar">
      <div className="navbar-brand">
        <Link to={isAdmin ? '/admin' : '/home'}>Ampan Aura & Co.</Link>
      </div>
      {/* Hamburger toggle for mobile */}
      <input type="checkbox" id="nav-toggle" className="nav-toggle" />
      <label htmlFor="nav-toggle" className="nav-toggle-label">
        <span></span>
      </label>
      <ul className="navbar-links">
        {isAdmin ? (
          /* Admin navigation links */
          <>
            <li><Link to="/admin">Dashboard</Link></li>
            <li><Link to="/users">Manage Users</Link></li>
            <li><Link to="/admin/inventory">Inventory</Link></li>
            <li><Link to="/admin/support">Support</Link></li>
            <li><Link to="/myaccount">My Account</Link></li>
            <li><Link to="/logout">Logout</Link></li>
          </>
        ) : (
          /* Regular user navigation links */
          <>
            <li><Link to="/home">Home</Link></li>
            <li><Link to="/categories">Categories</Link></li>
            <li><Link to="/myaccount">My Account</Link></li>
            <li><Link to="/cart">Cart</Link></li>
            <li><Link to="/wishlist">Wish List</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/help">Help</Link></li>
            <li><Link to="/logout">Logout</Link></li>
          </>
        )}
      </ul>
    </nav>
  );
}

function App() {
  return (
    <Router>
      <div className="app-wrapper">
        <Navbar />

        {/* Main content area with route definitions */}
        <main className="main-content">
          <Routes>
            {/* Public routes - accessible without login */}
            <Route path="/" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Protected routes - require authentication */}
            <Route path="/home" element={<ProtectedRoute><Home /></ProtectedRoute>} />
            <Route path="/categories" element={<ProtectedRoute><Categories /></ProtectedRoute>} />
            <Route path="/cart" element={<ProtectedRoute><Cart /></ProtectedRoute>} />
            <Route path="/wishlist" element={<ProtectedRoute><Wishlist /></ProtectedRoute>} />
            <Route path="/about" element={<ProtectedRoute><About /></ProtectedRoute>} />
            <Route path="/help" element={<ProtectedRoute><Help /></ProtectedRoute>} />
            <Route path="/myaccount" element={<ProtectedRoute><MyAccount /></ProtectedRoute>} />
            <Route path="/checkout" element={<ProtectedRoute><Checkout /></ProtectedRoute>} />
            <Route path="/logout" element={<Logout />} />

            {/* Admin-only routes */}
            <Route path="/admin" element={<AdminRoute><AdminDashboard /></AdminRoute>} />
            <Route path="/users" element={<AdminRoute><UserList /></AdminRoute>} />
            <Route path="/admin/inventory" element={<AdminRoute><InventoryManagement /></AdminRoute>} />
            <Route path="/admin/support" element={<AdminRoute><AdminSupport /></AdminRoute>} />
          </Routes>
        </main>

        {/* Shared footer across all pages */}
        <Footer />
      </div>
    </Router>
  );
}

export default App;
