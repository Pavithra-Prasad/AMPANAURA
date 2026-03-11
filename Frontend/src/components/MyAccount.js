/**
 * MyAccount Component
 * Displays user profile details and allows editing (Update operation).
 * Also provides account deletion (Delete operation).
 * Data is fetched from localStorage and updated via API calls.
 */
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function MyAccount() {
    const [user, setUser] = useState(null);
    const [editing, setEditing] = useState(false);
    const [form, setForm] = useState({ fullName: '', phone: '', dateOfBirth: '' });
    const [message, setMessage] = useState('');
    const navigate = useNavigate();

    // Load user data from localStorage on mount
    useEffect(() => {
        const stored = localStorage.getItem('user');
        if (stored) {
            const userData = JSON.parse(stored);
            setUser(userData);
            setForm({
                fullName: userData.fullName || '',
                phone: userData.phone || '',
                dateOfBirth: userData.dateOfBirth || '',
            });
        }
    }, []);

    // Handle form field changes
    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    // UPDATE - Save edited profile via PUT /api/users/:id
    const handleSave = async () => {
        try {
            const token = localStorage.getItem('token');
            const res = await axios.put(
                `http://localhost:5001/api/users/${user.id}`,
                form,
                { headers: { Authorization: `Bearer ${token}` } }
            );
            // Update localStorage with new data
            const updatedUser = { ...user, ...res.data.user };
            localStorage.setItem('user', JSON.stringify(updatedUser));
            setUser(updatedUser);
            setEditing(false);
            setMessage('Profile updated successfully!');
        } catch (err) {
            setMessage(err.response?.data?.message || 'Failed to update profile');
        }
    };

    // DELETE - Delete account via DELETE /api/users/:id
    const handleDelete = async () => {
        if (!window.confirm('Are you sure you want to delete your account? This cannot be undone.')) return;
        try {
            const token = localStorage.getItem('token');
            await axios.delete(`http://localhost:5001/api/users/${user.id}`, {
                headers: { Authorization: `Bearer ${token}` },
            });
            // Clear session and redirect to login
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            navigate('/');
        } catch (err) {
            setMessage(err.response?.data?.message || 'Failed to delete account');
        }
    };

    return (
        <div className="page-body p-3">
            <div className="container account-container">
                <div className="account-header">Account Settings</div>

                {/* Membership banner */}
                <div className="account-banner">
                    Join AA & Co+ for $1.99 - Exclusive member benefits including custom shopping perks and more!
                </div>

                <div className="account-header">Account Details</div>

                {/* Show success/error messages */}
                {message && <p className="text-center" style={{ color: message.includes('success') ? 'green' : 'red' }}>{message}</p>}

                {user ? (
                    <>
                        {editing ? (
                            /* Edit mode - show form fields */
                            <div className="edit-profile-form">
                                <div className="mb-3">
                                    <label className="form-label">Full Name</label>
                                    <input type="text" className="form-control" name="fullName" value={form.fullName} onChange={handleChange} />
                                </div>
                                <div className="mb-3">
                                    <label className="form-label">Phone</label>
                                    <input type="text" className="form-control" name="phone" value={form.phone} onChange={handleChange} placeholder="123-456-7890" />
                                </div>
                                <div className="mb-3">
                                    <label className="form-label">Date of Birth</label>
                                    <input type="date" className="form-control" name="dateOfBirth" value={form.dateOfBirth} onChange={handleChange} />
                                </div>
                                <button className="btn btn-success me-2" onClick={handleSave}>Save Changes</button>
                                <button className="btn btn-secondary" onClick={() => setEditing(false)}>Cancel</button>
                            </div>
                        ) : (
                            /* View mode - show user details */
                            <>
                                <ul className="account-details">
                                    <li><span>Name</span><span>{user.fullName}</span></li>
                                    <li><span>Email</span><span>{user.email}</span></li>
                                    <li><span>Role</span><span>{user.role}</span></li>
                                </ul>
                                <div className="text-center mt-3">
                                    <button className="btn btn-primary me-2" onClick={() => setEditing(true)} style={{ backgroundColor: 'rgb(6, 128, 87)', border: 'none' }}>
                                        Edit Profile
                                    </button>
                                    <button className="btn btn-danger" onClick={handleDelete}>
                                        Delete Account
                                    </button>
                                </div>
                            </>
                        )}
                    </>
                ) : (
                    <p className="text-center">Please log in to view your account details.</p>
                )}
            </div>
        </div>
    );
}

export default MyAccount;
