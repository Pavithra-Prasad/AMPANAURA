/**
 * Login Component
 * Handles user authentication via POST /api/users/login.
 * On success: stores JWT token and user data in localStorage (session management),
 * then redirects to the Home page.
 * Uses bcrypt-hashed password comparison on the backend.
 */
import React, { useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';

function Login() {
  const [credentials, setCredentials] = useState({ email: '', password: '' });
  const [message, setMessage] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setCredentials({ ...credentials, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:5001/api/users/login', credentials);
      setMessage(response.data.message);
      setIsSuccess(true);
      if (response.data.token) {
        localStorage.setItem('token', response.data.token);
      }
      if (response.data.user) {
        localStorage.setItem('user', JSON.stringify(response.data.user));
      }
      // Redirect based on role after successful login
      const userRole = response.data.user?.role;
      setTimeout(() => {
        navigate(userRole === 'admin' ? '/admin' : '/home');
      }, 500);
    } catch (error) {
      setMessage(error.response?.data?.message || 'Login failed.');
      setIsSuccess(false);
    }
  };

  return (
    <div className="auth-container">
      <h2>Login</h2>
      <form onSubmit={handleSubmit} noValidate>
        <div className="mb-3">
          <label className="form-label">Email address</label>
          <input
            type="email"
            className="form-control"
            name="email"
            placeholder="Enter your email"
            required
            onChange={handleChange}
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Password</label>
          <input
            type="password"
            className="form-control"
            name="password"
            placeholder="Enter your password"
            required
            onChange={handleChange}
          />
        </div>
        <button type="submit" className="btn btn-auth">
          Login
        </button>
      </form>
      {message && <p className={isSuccess ? 'text-success' : 'text-danger'}>{message}</p>}
      <p className="text-center mt-3">
        Don't have an account? <Link to="/register" className="toggle-link">Create Account</Link>
      </p>
    </div>
  );
}

export default Login;
