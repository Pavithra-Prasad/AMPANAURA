/**
 * AdminSupport Component (Admin Only)
 * Admin view of support queries submitted by users.
 * Shows a table of submitted queries with status management.
 */
import React, { useState } from 'react';

// Sample support queries (in production, these would come from the database)
const initialQueries = [
    { id: 1, name: 'Jane Doe', email: 'jane@gmail.com', query: 'My order #1042 has not arrived yet. It has been 5 days.', status: 'Open', date: '2026-03-07' },
    { id: 2, name: 'Mike Smith', email: 'mike@gmail.com', query: 'I received a damaged item. Need a replacement.', status: 'In Progress', date: '2026-03-06' },
    { id: 3, name: 'Sara Lee', email: 'sara@gmail.com', query: 'Can I return the Dior Combo Pack? Unopened.', status: 'Resolved', date: '2026-03-05' },
    { id: 4, name: 'Raj Patel', email: 'raj@gmail.com', query: 'Payment was charged twice for my order. Please refund.', status: 'Open', date: '2026-03-08' },
];

function AdminSupport() {
    const [queries, setQueries] = useState(initialQueries);
    const [toast, setToast] = useState({ show: false, message: '', type: 'success' });

    // Show toast notification
    const showToast = (message, type = 'success') => {
        setToast({ show: true, message, type });
        setTimeout(() => setToast({ show: false, message: '', type: 'success' }), 2500);
    };

    // Update query status
    const updateStatus = (id, newStatus) => {
        setQueries(queries.map(q => q.id === id ? { ...q, status: newStatus } : q));
        showToast(`✓ Query #${id} marked as ${newStatus}`);
    };

    // Delete a resolved query
    const deleteQuery = (id) => {
        setQueries(queries.filter(q => q.id !== id));
        showToast('✓ Query removed');
    };

    // Status badge color
    const statusBadge = (status) => {
        if (status === 'Open') return 'bg-danger';
        if (status === 'In Progress') return 'bg-warning text-dark';
        return 'bg-success';
    };

    const openCount = queries.filter(q => q.status === 'Open').length;
    const progressCount = queries.filter(q => q.status === 'In Progress').length;
    const resolvedCount = queries.filter(q => q.status === 'Resolved').length;

    return (
        <div className="page-body p-3">
            {/* Toast Notification */}
            {toast.show && (
                <div className={`toast-notification ${toast.type}`}>{toast.message}</div>
            )}

            <div className="container mt-4">
                <h2 className="text-center mb-2" style={{ color: 'rgb(6, 128, 87)', fontWeight: 'bold' }}>
                    Support Queries
                </h2>
                <p className="text-center text-muted">Manage customer support requests</p>

                {/* Stats */}
                <div className="row mt-3 mb-4">
                    <div className="col-md-4">
                        <div className="card text-center" style={{ borderTop: '4px solid #e74c3c' }}>
                            <div className="card-body">
                                <h3 style={{ color: '#e74c3c', fontWeight: 'bold' }}>{openCount}</h3>
                                <p className="text-muted">Open</p>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-4">
                        <div className="card text-center" style={{ borderTop: '4px solid #e67e22' }}>
                            <div className="card-body">
                                <h3 style={{ color: '#e67e22', fontWeight: 'bold' }}>{progressCount}</h3>
                                <p className="text-muted">In Progress</p>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-4">
                        <div className="card text-center" style={{ borderTop: '4px solid #27ae60' }}>
                            <div className="card-body">
                                <h3 style={{ color: '#27ae60', fontWeight: 'bold' }}>{resolvedCount}</h3>
                                <p className="text-muted">Resolved</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Queries Table */}
                <div className="table-responsive" style={{ backgroundColor: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 0 15px rgba(0,0,0,0.1)' }}>
                    <table className="table table-bordered">
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>Customer</th>
                                <th>Email</th>
                                <th>Query</th>
                                <th>Date</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {queries.map(q => (
                                <tr key={q.id}>
                                    <td>{q.id}</td>
                                    <td>{q.name}</td>
                                    <td>{q.email}</td>
                                    <td style={{ maxWidth: '250px' }}>{q.query}</td>
                                    <td>{q.date}</td>
                                    <td><span className={`badge ${statusBadge(q.status)}`}>{q.status}</span></td>
                                    <td>
                                        {q.status === 'Open' && (
                                            <button className="btn btn-warning btn-sm me-1" onClick={() => updateStatus(q.id, 'In Progress')}>Start</button>
                                        )}
                                        {q.status === 'In Progress' && (
                                            <button className="btn btn-success btn-sm me-1" onClick={() => updateStatus(q.id, 'Resolved')}>Resolve</button>
                                        )}
                                        {q.status === 'Resolved' && (
                                            <button className="btn btn-danger btn-sm" onClick={() => deleteQuery(q.id)}>Remove</button>
                                        )}
                                    </td>
                                </tr>
                            ))}
                            {queries.length === 0 && (
                                <tr><td colSpan="7" className="text-center text-muted">No support queries found</td></tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

export default AdminSupport;
