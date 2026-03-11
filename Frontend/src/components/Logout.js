import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

function Logout() {
    useEffect(() => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
    }, []);

    return (
        <div className="page-body d-flex justify-content-center align-items-center" style={{ minHeight: '70vh' }}>
            <div className="logout-container text-center">
                <h1 style={{ color: 'rgb(6, 128, 87)', fontWeight: 'bold' }}>You have successfully logged out</h1>
                <p style={{ color: '#555', margin: '1rem 0 2rem' }}>Thank you for visiting AA & Co. We hope to see you again soon!</p>
                <Link to="/" className="btn btn-home px-4 py-2" style={{ backgroundColor: 'rgb(6, 128, 87)', color: 'white', borderRadius: '25px', border: 'none' }}>
                    Go to Login
                </Link>
            </div>
        </div>
    );
}

export default Logout;
