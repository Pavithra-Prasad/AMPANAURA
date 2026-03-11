import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

function Cart() {
    const [cart, setCart] = useState([]);

    useEffect(() => {
        const stored = JSON.parse(localStorage.getItem('cart')) || [];
        setCart(stored);
    }, []);

    const removeItem = (index) => {
        const updated = [...cart];
        updated.splice(index, 1);
        setCart(updated);
        localStorage.setItem('cart', JSON.stringify(updated));
    };

    const totalPrice = cart.reduce((total, item) => total + (item.price * item.quantity), 0);

    return (
        <div className="page-body p-3">
            <div className="container cart-container">
                <h2 className="text-center mb-4">Your Cart</h2>
                {cart.length === 0 ? (
                    <p className="text-center">Your cart is empty! <Link to="/categories">Browse Categories</Link></p>
                ) : (
                    <>
                        {cart.map((item, index) => (
                            <div className="cart-item" key={index}>
                                <img src={process.env.PUBLIC_URL + '/' + item.img} alt={item.name} />
                                <div className="details">
                                    <h5>{item.name}</h5>
                                    <p>${item.price} x {item.quantity}</p>
                                    <p><strong>Subtotal:</strong> ${(item.price * item.quantity).toFixed(2)}</p>
                                </div>
                                <button className="btn btn-danger btn-sm" onClick={() => removeItem(index)}>Remove</button>
                            </div>
                        ))}
                        <div className="text-end mt-3">
                            <h5>Total: ${totalPrice.toFixed(2)}</h5>
                            <Link to="/checkout" className="btn btn-success">Checkout</Link>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}

export default Cart;
