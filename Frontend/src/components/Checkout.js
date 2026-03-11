/**
 * Checkout Component
 * Displays order summary from cart (localStorage) and integrates PayPal
 * payment gateway (Sandbox mode for demo). Shows payment confirmation
 * after successful transaction.
 * Guideline: "In the case of e-commerce use payment gateway API"
 */
import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

function Checkout() {
    const [cart, setCart] = useState([]);
    const [paid, setPaid] = useState(false);
    const [paymentDetails, setPaymentDetails] = useState(null);
    const paypalRef = useRef(null);
    const paypalRendered = useRef(false);

    // Load cart items from localStorage
    useEffect(() => {
        const stored = JSON.parse(localStorage.getItem('cart')) || [];
        setCart(stored);
    }, []);

    // Calculate total price
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    // Initialize PayPal button once cart is loaded
    useEffect(() => {
        // Only render if PayPal SDK is loaded, cart has items, and not already rendered
        if (!window.paypal || cart.length === 0 || paypalRendered.current) return;

        paypalRendered.current = true;

        window.paypal.Buttons({
            // Create order with the cart total
            createOrder: function (data, actions) {
                return actions.order.create({
                    purchase_units: [{
                        amount: {
                            value: total.toFixed(2)
                        }
                    }]
                });
            },
            // Handle successful payment
            onApprove: function (data, actions) {
                return actions.order.capture().then(function (details) {
                    setPaymentDetails({
                        name: details.payer.name.given_name + ' ' + details.payer.name.surname,
                        email: details.payer.email_address,
                        transactionId: details.id,
                        amount: details.purchase_units[0].amount.value,
                    });
                    setPaid(true);
                    localStorage.removeItem('cart'); // Clear cart after payment
                });
            },
            // Handle payment errors
            onError: function (err) {
                console.error('PayPal Error:', err);
                alert('An error occurred during the transaction. Please try again.');
            }
        }).render(paypalRef.current);
    }, [cart, total]);

    // Payment success view
    if (paid) {
        return (
            <div className="page-body p-3">
                <div className="checkout-container text-center">
                    <h3 style={{ color: '#28a745' }}>✅ Payment Successful!</h3>
                    {paymentDetails && (
                        <>
                            <p><strong>Transaction ID:</strong> {paymentDetails.transactionId}</p>
                            <p><strong>Payer:</strong> {paymentDetails.name}</p>
                            <p><strong>Email:</strong> {paymentDetails.email}</p>
                            <p><strong>Amount Paid:</strong> ${paymentDetails.amount}</p>
                        </>
                    )}
                    <div className="mt-3">
                        <Link to="/categories" className="btn btn-success me-2">Back to Categories</Link>
                        <Link to="/home" className="btn" style={{ backgroundColor: 'rgb(6, 128, 87)', color: 'white', border: 'none' }}>Go Home</Link>
                    </div>
                </div>
            </div>
        );
    }

    // Checkout view with order summary and PayPal button
    return (
        <div className="page-body p-3">
            <div className="checkout-container">
                <h2 className="text-center mb-4">Checkout</h2>

                {cart.length === 0 ? (
                    <p className="text-center">Your cart is empty. <Link to="/categories">Browse Categories</Link></p>
                ) : (
                    <>
                        {/* Order Summary */}
                        <div className="order-summary mt-4">
                            <h4>Order Summary</h4>
                            <ul className="list-unstyled">
                                {cart.map((item, i) => (
                                    <li key={i} className="d-flex justify-content-between mb-2">
                                        <span>{item.name}</span>
                                        <span>${item.price.toFixed(2)} x {item.quantity} = ${(item.price * item.quantity).toFixed(2)}</span>
                                    </li>
                                ))}
                            </ul>
                            <hr />
                            <p className="text-end"><strong>Total: ${total.toFixed(2)}</strong></p>
                        </div>

                        {/* PayPal Payment Button (Sandbox/Demo mode) */}
                        <div className="mt-3">
                            <p className="text-center text-muted"><small>Pay securely with PayPal (Sandbox Demo Mode)</small></p>
                            <div ref={paypalRef}></div>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}

export default Checkout;
