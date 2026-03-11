import React from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
    return (
        <nav className="app-navbar">
            <div className="navbar-brand">
                <Link to="/">Ampan Aura & Co.</Link>
            </div>
            <ul className="navbar-links">
                <li><Link to="/">Login</Link></li>
                <li><Link to="/register">Register</Link></li>
                <li><Link to="/users">Users</Link></li>
            </ul>
        </nav>
    );
}

export default Navbar;
