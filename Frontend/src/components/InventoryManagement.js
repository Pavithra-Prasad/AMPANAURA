/**
 * InventoryManagement Component (Admin Only)
 * Admin view of all products with ability to manage stock.
 * Shows products in a table format with edit/stock controls.
 */
import React, { useState } from 'react';

const initialProducts = [
    { id: 1, section: 'Beauty Insider Awards', name: 'YSL Perfume', price: 120, stock: 45, img: 'YSLPerfume.jpeg' },
    { id: 2, section: 'Beauty Insider Awards', name: 'Bonding Oil', price: 45, stock: 120, img: 'BondingOil.jpeg' },
    { id: 3, section: 'Beauty Insider Awards', name: 'Dior Combo Pack', price: 180, stock: 28, img: 'Dior.jpeg' },
    { id: 4, section: 'Most Searched', name: 'Ordinary Toner', price: 25, stock: 200, img: 'OrdinarySerum.jpeg' },
    { id: 5, section: 'Most Searched', name: 'Dot & Key Sunscreen', price: 30, stock: 85, img: 'Dot and key sunscreen.jpeg' },
    { id: 6, section: 'Most Searched', name: 'MARS Foundation', price: 49, stock: 60, img: 'MARS foundation.jpeg' },
    { id: 7, section: 'Top Picks', name: 'Laneige Lip Sleeping Mask', price: 1, stock: 300, img: 'Laneige lip mask.jpeg' },
    { id: 8, section: 'Top Picks', name: 'Cetaphil Gentle Cleanser', price: 35, stock: 150, img: 'Cetaphil cleanser.jpeg' },
    { id: 9, section: 'Top Picks', name: 'Kylie Loose Setting Powder', price: 120, stock: 40, img: 'Kylie loose powder.jpeg' },
];

function InventoryManagement() {
    const [products, setProducts] = useState(initialProducts);
    const [editingId, setEditingId] = useState(null);
    const [editForm, setEditForm] = useState({ price: '', stock: '' });
    const [toast, setToast] = useState({ show: false, message: '', type: 'success' });

    // Show toast notification
    const showToast = (message, type = 'success') => {
        setToast({ show: true, message, type });
        setTimeout(() => setToast({ show: false, message: '', type: 'success' }), 2500);
    };

    // Start editing a product
    const startEdit = (product) => {
        setEditingId(product.id);
        setEditForm({ price: product.price, stock: product.stock });
    };

    // Save edited product
    const handleSave = (id) => {
        setProducts(products.map(p =>
            p.id === id ? { ...p, price: Number(editForm.price), stock: Number(editForm.stock) } : p
        ));
        setEditingId(null);
        showToast('✓ Product updated successfully!');
    };

    // Calculate totals
    const totalStock = products.reduce((sum, p) => sum + p.stock, 0);
    const totalValue = products.reduce((sum, p) => sum + (p.price * p.stock), 0);
    const lowStock = products.filter(p => p.stock < 50).length;

    return (
        <div className="page-body p-3">
            {/* Toast Notification */}
            {toast.show && (
                <div className={`toast-notification ${toast.type}`}>{toast.message}</div>
            )}

            <div className="container mt-4">
                <h2 className="text-center mb-2" style={{ color: 'rgb(6, 128, 87)', fontWeight: 'bold' }}>
                    Inventory Management
                </h2>
                <p className="text-center text-muted">Manage product stock and pricing</p>

                {/* Inventory Stats */}
                <div className="row mt-3 mb-4">
                    <div className="col-md-4">
                        <div className="card text-center" style={{ borderTop: '4px solid rgb(6, 128, 87)' }}>
                            <div className="card-body">
                                <h3 style={{ color: 'rgb(6, 128, 87)', fontWeight: 'bold' }}>{products.length}</h3>
                                <p className="text-muted">Total Products</p>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-4">
                        <div className="card text-center" style={{ borderTop: '4px solid #3498db' }}>
                            <div className="card-body">
                                <h3 style={{ color: '#3498db', fontWeight: 'bold' }}>{totalStock}</h3>
                                <p className="text-muted">Total Stock Units</p>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-4">
                        <div className="card text-center" style={{ borderTop: lowStock > 0 ? '4px solid #e74c3c' : '4px solid #27ae60' }}>
                            <div className="card-body">
                                <h3 style={{ color: lowStock > 0 ? '#e74c3c' : '#27ae60', fontWeight: 'bold' }}>{lowStock}</h3>
                                <p className="text-muted">Low Stock Alerts</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Products Table */}
                <div className="table-responsive" style={{ backgroundColor: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 0 15px rgba(0,0,0,0.1)' }}>
                    <table className="table table-bordered table-striped">
                        <thead>
                            <tr>
                                <th>Image</th>
                                <th>Product</th>
                                <th>Category</th>
                                <th>Price ($)</th>
                                <th>Stock</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {products.map(product => (
                                <tr key={product.id}>
                                    <td><img src={process.env.PUBLIC_URL + '/' + product.img} alt={product.name} style={{ width: '50px', height: '50px', objectFit: 'cover', borderRadius: '6px' }} /></td>
                                    <td>{product.name}</td>
                                    <td>{product.section}</td>
                                    {editingId === product.id ? (
                                        <>
                                            <td><input type="number" className="form-control form-control-sm" value={editForm.price} onChange={(e) => setEditForm({ ...editForm, price: e.target.value })} /></td>
                                            <td><input type="number" className="form-control form-control-sm" value={editForm.stock} onChange={(e) => setEditForm({ ...editForm, stock: e.target.value })} /></td>
                                            <td>—</td>
                                            <td>
                                                <button className="btn btn-success btn-sm me-1" onClick={() => handleSave(product.id)}>Save</button>
                                                <button className="btn btn-secondary btn-sm" onClick={() => setEditingId(null)}>Cancel</button>
                                            </td>
                                        </>
                                    ) : (
                                        <>
                                            <td>${product.price}</td>
                                            <td>{product.stock}</td>
                                            <td>
                                                {product.stock < 30 ? (
                                                    <span className="badge bg-danger">Low Stock</span>
                                                ) : product.stock < 80 ? (
                                                    <span className="badge bg-warning text-dark">Medium</span>
                                                ) : (
                                                    <span className="badge bg-success">In Stock</span>
                                                )}
                                            </td>
                                            <td>
                                                <button className="btn btn-sm me-1" style={{ backgroundColor: 'rgb(6, 128, 87)', color: 'white', border: 'none' }} onClick={() => startEdit(product)}>Edit</button>
                                            </td>
                                        </>
                                    )}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Inventory Value */}
                <div className="text-end mt-3">
                    <p className="text-muted">Total Inventory Value: <strong style={{ color: 'rgb(6, 128, 87)' }}>${totalValue.toLocaleString()}</strong></p>
                </div>
            </div>
        </div>
    );
}

export default InventoryManagement;
