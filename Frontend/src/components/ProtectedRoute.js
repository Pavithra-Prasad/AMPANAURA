/**
 * ProtectedRoute Component
 * Wraps routes that require authentication.
 * Redirects to login page if no JWT token is found in localStorage.
 * Used in App.js to protect pages like Home, Cart, MyAccount, etc.
 */
import React from 'react';
import { Navigate } from 'react-router-dom';

function ProtectedRoute({ children }) {
    const token = localStorage.getItem('token');

    // If no token, redirect to login
    if (!token) {
        return <Navigate to="/" replace />;
    }

    return children;
}

/**
 * AdminRoute Component
 * Wraps routes that require admin role.
 * Checks both token existence and admin role in localStorage.
 */
function AdminRoute({ children }) {
    const token = localStorage.getItem('token');
    const user = JSON.parse(localStorage.getItem('user') || '{}');

    // Must be logged in AND have admin role
    if (!token || user.role !== 'admin') {
        return <Navigate to="/" replace />;
    }

    return children;
}

export { ProtectedRoute, AdminRoute };
