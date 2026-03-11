/**
 * Help Component
 * Contact form with validation and support options (Chatbot, Call Us).
 * Uses toast notifications for feedback instead of alert().
 */
import React, { useState } from 'react';

function Help() {
    const [form, setForm] = useState({ name: '', email: '', query: '' });
    const [errors, setErrors] = useState({});
    const [toast, setToast] = useState({ show: false, message: '', type: 'success' });

    // Show toast notification for 2.5 seconds
    const showToast = (message, type = 'success') => {
        setToast({ show: true, message, type });
        setTimeout(() => setToast({ show: false, message: '', type: 'success' }), 2500);
    };

    // Validate form fields
    const validate = () => {
        const errs = {};
        if (!/^[a-zA-Z\s]{2,50}$/.test(form.name.trim())) errs.name = 'Name must be 2-50 characters, letters only.';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) errs.email = 'Please enter a valid email address.';
        if (!form.query.trim()) errs.query = 'Please enter your query or issue.';
        setErrors(errs);
        return Object.keys(errs).length === 0;
    };

    // Handle form submission
    const handleSubmit = (e) => {
        e.preventDefault();
        if (validate()) {
            showToast('✓ Your query has been submitted successfully!', 'success');
            setForm({ name: '', email: '', query: '' });
        }
    };

    // Handle input changes
    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    return (
        <div className="page-body p-3">
            {/* Toast Notification */}
            {toast.show && (
                <div className={`toast-notification ${toast.type}`}>
                    {toast.message}
                </div>
            )}

            <div className="container help-container">
                <h2 className="text-center mb-4">Help & Support</h2>
                <p className="text-center">Need assistance? Fill out the form below or use our support options.</p>

                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label className="form-label">Your Name</label>
                        <input type="text" className="form-control" name="name" placeholder="Enter your name" value={form.name} onChange={handleChange} />
                        {errors.name && <small className="text-danger">{errors.name}</small>}
                    </div>
                    <div className="mb-3">
                        <label className="form-label">Your Email</label>
                        <input type="email" className="form-control" name="email" placeholder="Enter your email" value={form.email} onChange={handleChange} />
                        {errors.email && <small className="text-danger">{errors.email}</small>}
                    </div>
                    <div className="mb-3">
                        <label className="form-label">Your Query</label>
                        <textarea className="form-control" name="query" rows="4" placeholder="Enter your query or issue" value={form.query} onChange={handleChange}></textarea>
                        {errors.query && <small className="text-danger">{errors.query}</small>}
                    </div>
                    <button type="submit" className="btn btn-primary w-100" style={{ backgroundColor: 'rgb(6, 128, 87)', border: 'none' }}>Submit</button>
                </form>

                <div className="help-buttons mt-3">
                    <button className="btn btn-secondary" onClick={() => showToast('📞 Connecting to our support team...', 'success')}>
                        <i className="fas fa-phone"></i> Call Us
                    </button>
                </div>
            </div>
        </div>
    );
}

export default Help;
