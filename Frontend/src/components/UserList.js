/**
 * UserList Component (Admin Dashboard)
 * Displays all registered users in a table with Edit and Delete actions.
 * Only accessible by admin users (protected by backend middleware).
 * Implements Read (list all) and Delete (remove user) CRUD operations.
 */
import React, { useEffect, useState } from 'react';
import axios from 'axios';

function UserList() {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({ fullName: '', phone: '' });

  // Fetch all users on component mount
  useEffect(() => {
    fetchUsers();
  }, []);

  // READ - Fetch all users from admin endpoint
  const fetchUsers = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get('http://localhost:5001/api/users/admin/users', {
        headers: { Authorization: `Bearer ${token}` },
      });
      setUsers(response.data);
    } catch (err) {
      setError('Failed to fetch users. Make sure you are logged in as admin.');
    }
  };

  // Start editing a user row
  const startEdit = (user) => {
    setEditingId(user._id);
    setEditForm({ fullName: user.fullName, phone: user.phone || '' });
  };

  // UPDATE - Save edited user via PUT /api/users/:id
  const handleUpdate = async (id) => {
    try {
      const token = localStorage.getItem('token');
      await axios.put(`http://localhost:5001/api/users/${id}`, editForm, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setEditingId(null);
      fetchUsers(); // Refresh the list
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update user');
    }
  };

  // DELETE - Remove user via DELETE /api/users/:id
  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this user?')) return;
    try {
      const token = localStorage.getItem('token');
      await axios.delete(`http://localhost:5001/api/users/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchUsers(); // Refresh the list after deletion
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete user');
    }
  };

  return (
    <div className="page-body p-3">
      <div className="container mt-4">
        <h2 className="text-center mb-4" style={{ color: 'rgb(6, 128, 87)' }}>Admin Dashboard - User Management</h2>
        {error && <p className="text-danger text-center">{error}</p>}

        {/* Users table with CRUD actions */}
        <div className="table-responsive" style={{ backgroundColor: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 0 15px rgba(0,0,0,0.1)' }}>
          <table className="table table-bordered table-striped">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Role</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user._id}>
                  {editingId === user._id ? (
                    /* Inline edit mode */
                    <>
                      <td>
                        <input className="form-control form-control-sm" value={editForm.fullName}
                          onChange={(e) => setEditForm({ ...editForm, fullName: e.target.value })} />
                      </td>
                      <td>{user.email}</td>
                      <td>
                        <input className="form-control form-control-sm" value={editForm.phone}
                          onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })} />
                      </td>
                      <td>{user.role}</td>
                      <td>
                        <button className="btn btn-success btn-sm me-1" onClick={() => handleUpdate(user._id)}>Save</button>
                        <button className="btn btn-secondary btn-sm" onClick={() => setEditingId(null)}>Cancel</button>
                      </td>
                    </>
                  ) : (
                    /* Normal display mode */
                    <>
                      <td>{user.fullName}</td>
                      <td>{user.email}</td>
                      <td>{user.phone || 'N/A'}</td>
                      <td>{user.role}</td>
                      <td>
                        <button className="btn btn-primary btn-sm me-1" onClick={() => startEdit(user)} style={{ backgroundColor: 'rgb(6, 128, 87)', border: 'none' }}>Edit</button>
                        <button className="btn btn-danger btn-sm" onClick={() => handleDelete(user._id)}>Delete</button>
                      </td>
                    </>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default UserList;
