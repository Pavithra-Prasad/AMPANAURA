/**
 * AdminDashboard Component
 * Admin-only home page shown after admin login.
 * Displays quick stats and navigation to user management.
 * Only accessible by users with role === 'admin'.
 */
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

function AdminDashboard() {
    const [userCount, setUserCount] = useState(0);
    const [users, setUsers] = useState([]);
    const [error, setError] = useState('');
    const admin = JSON.parse(localStorage.getItem('user') || '{}');

    // Fetch user stats on mount
    useEffect(() => {
        const fetchStats = async () => {
            try {
                const token = localStorage.getItem('token');
                const res = await axios.get('http://localhost:5001/api/users/admin/users', {
                    headers: { Authorization: `Bearer ${token}` },
                });
                setUsers(res.data);
                setUserCount(res.data.length);
            } catch (err) {
                setError('Failed to load stats.');
            }
        };
        fetchStats();
    }, []);

    return (
        <div className="page-body p-3">
            <div className="container mt-4">
                <h2 className="text-center mb-2" style={{ color: 'rgb(6, 128, 87)', fontWeight: 'bold' }}>Admin Dashboard</h2>
                <p className="text-center text-muted">Welcome back, <strong>{admin.fullName || 'Admin'}</strong></p>

                {error && <p className="text-danger text-center">{error}</p>}

                {/* Quick Stats Cards */}
                <div className="row mt-4 mb-4">
                    <div className="col-md-4">
                        <div className="card text-center" style={{ borderTop: '4px solid rgb(6, 128, 87)' }}>
                            <div className="card-body">
                                <h3 style={{ color: 'rgb(6, 128, 87)', fontWeight: 'bold' }}>{userCount}</h3>
                                <p className="card-text text-muted">Total Users</p>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-4">
                        <div className="card text-center" style={{ borderTop: '4px solid #e67e22' }}>
                            <div className="card-body">
                                <h3 style={{ color: '#e67e22', fontWeight: 'bold' }}>{users.filter(u => u.role === 'admin').length}</h3>
                                <p className="card-text text-muted">Admins</p>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-4">
                        <div className="card text-center" style={{ borderTop: '4px solid #3498db' }}>
                            <div className="card-body">
                                <h3 style={{ color: '#3498db', fontWeight: 'bold' }}>{users.filter(u => u.role === 'user').length}</h3>
                                <p className="card-text text-muted">Customers</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="card" style={{ padding: '25px', borderRadius: '10px', boxShadow: '0 0 15px rgba(0,0,0,0.1)' }}>
                    <h4 className="mb-3">Quick Actions</h4>
                    <div className="d-flex flex-wrap gap-3">
                        <Link to="/users" className="btn btn-lg" style={{ backgroundColor: 'rgb(6, 128, 87)', color: 'white', border: 'none' }}>
                            <i className="fas fa-users me-2"></i>Manage Users
                        </Link>
                        <Link to="/admin/inventory" className="btn btn-lg btn-outline-secondary">
                            <i className="fas fa-boxes me-2"></i>Manage Inventory
                        </Link>
                        <Link to="/admin/support" className="btn btn-lg btn-outline-secondary">
                            <i className="fas fa-life-ring me-2"></i>Support Queries
                        </Link>
                    </div>
                </div>

                {/* Recent Users Table */}
                <div className="card mt-4" style={{ padding: '25px', borderRadius: '10px', boxShadow: '0 0 15px rgba(0,0,0,0.1)' }}>
                    <h4 className="mb-3">Recent Users</h4>
                    <div className="table-responsive">
                        <table className="table table-bordered table-striped">
                            <thead>
                                <tr><th>Name</th><th>Email</th><th>Role</th></tr>
                            </thead>
                            <tbody>
                                {users.slice(0, 5).map(u => (
                                    <tr key={u._id}>
                                        <td>{u.fullName}</td>
                                        <td>{u.email}</td>
                                        <td>{u.role}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    {users.length > 5 && (
                        <Link to="/users" className="text-center d-block" style={{ color: 'rgb(6, 128, 87)' }}>
                            View all {userCount} users →
                        </Link>
                    )}
                </div>
            </div>
        </div>
    );
}

export default AdminDashboard;
