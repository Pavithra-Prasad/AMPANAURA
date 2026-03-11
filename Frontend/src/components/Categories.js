/**
 * Categories Component
 * Displays all products organized by section (Beauty Insider Awards, Most Searched, Top Picks).
 * Includes Add to Cart and Wishlist functionality using localStorage.
 * Shows a toast notification instead of alert() for better UX.
 */
import React, { useState } from 'react';

const products = [
    // Beauty Insider Awards
    { section: 'Beauty Insider Awards', name: 'YSL Perfume', price: 120, img: 'YSLPerfume.jpeg', desc: "Experience the luxury of YSL's signature perfume, perfect for any occasion." },
    { section: 'Beauty Insider Awards', name: 'Bonding Oil', price: 45, img: 'BondingOil.jpeg', desc: 'Nourish your hair with this premium bonding oil for a silky-smooth finish.' },
    { section: 'Beauty Insider Awards', name: 'Dior Combo Pack', price: 180, img: 'Dior.jpeg', desc: 'A luxurious Dior combo pack with all your beauty essentials in one.' },
    // Most Searched
    { section: 'Most Searched', name: 'Ordinary Toner', price: 25, img: 'OrdinarySerum.jpeg', desc: 'The Ordinary Glycolic Acid Toner is a gentle exfoliating solution with 7% glycolic acid.' },
    { section: 'Most Searched', name: 'Dot & Key Sunscreen', price: 30, img: 'Dot and key sunscreen.jpeg', desc: 'Dot & Key Tinted Sunscreen SPF 50+ offers sun protection with light coverage.' },
    { section: 'Most Searched', name: 'MARS Foundation', price: 49, img: 'MARS foundation.jpeg', desc: 'MARS Foundation offers versatile coverage, tailored for Indian skin tones.' },
    // Top Picks
    { section: 'Top Picks', name: 'Laneige Lip Sleeping Mask', price: 1, img: 'Laneige lip mask.jpeg', desc: 'Laneige Lip Sleeping Mask deeply hydrates and softens lips overnight.' },
    { section: 'Top Picks', name: 'Cetaphil Gentle Cleanser', price: 35, img: 'Cetaphil cleanser.jpeg', desc: 'Cetaphil Gentle Cleanser gently cleanses while hydrating sensitive skin.' },
    { section: 'Top Picks', name: 'Kylie Loose Setting Powder', price: 120, img: 'Kylie loose powder.jpeg', desc: 'Kylie Loose Setting Powder mattifies and blurs for a natural finish.' },
];

function Categories() {
    // Toast notification state
    const [toast, setToast] = useState({ show: false, message: '', type: 'success' });

    // Show toast notification for 2.5 seconds
    const showToast = (message, type = 'success') => {
        setToast({ show: true, message, type });
        setTimeout(() => setToast({ show: false, message: '', type: 'success' }), 2500);
    };

    // Add product to cart (stored in localStorage)
    const addToCart = (product) => {
        let cart = JSON.parse(localStorage.getItem('cart')) || [];
        const existing = cart.find(item => item.name === product.name);
        if (existing) {
            existing.quantity += 1;
        } else {
            cart.push({ name: product.name, price: product.price, img: product.img, quantity: 1 });
        }
        localStorage.setItem('cart', JSON.stringify(cart));
        showToast(`✓ ${product.name} added to cart!`, 'success');
    };

    // Add product to wishlist (stored in localStorage)
    const addToWishlist = (product) => {
        let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
        if (!wishlist.find(item => item.name === product.name)) {
            wishlist.push({ name: product.name, price: product.price, img: product.img });
            localStorage.setItem('wishlist', JSON.stringify(wishlist));
            showToast(`♥ ${product.name} added to wishlist!`, 'success');
        } else {
            showToast(`${product.name} is already in your wishlist`, 'warning');
        }
    };

    const sections = [...new Set(products.map(p => p.section))];

    return (
        <div className="page-body p-3">
            {/* Toast Notification */}
            {toast.show && (
                <div className={`toast-notification ${toast.type}`}>
                    {toast.message}
                </div>
            )}

            <div className="container mt-4">
                <h2 className="text-center mb-4">Our Categories</h2>

                {/* Brand Logos */}
                <div className="brand-section">
                    <img src={process.env.PUBLIC_URL + '/MAC.jpeg'} alt="MAC" className="brand-logo" />
                    <img src={process.env.PUBLIC_URL + '/Givenchy.jpeg'} alt="Givenchy" className="brand-logo" />
                    <img src={process.env.PUBLIC_URL + '/YSL.jpeg'} alt="YSL" className="brand-logo" />
                    <img src={process.env.PUBLIC_URL + '/COSRX.jpeg'} alt="COSRX" className="brand-logo" />
                </div>

                {/* Product sections */}
                {sections.map(section => (
                    <div key={section}>
                        <h3 className="text-center mt-5 mb-3">{section}</h3>
                        <div className="row mb-5">
                            {products.filter(p => p.section === section).map(product => (
                                <div className="col-md-4" key={product.name}>
                                    <div className="card h-100">
                                        <img src={process.env.PUBLIC_URL + '/' + product.img} className="card-img-top product-card-img" alt={product.name} />
                                        <div className="card-body">
                                            <h5 className="card-title">{product.name}</h5>
                                            <p className="card-text">{product.desc}</p>
                                            <p className="card-text"><strong>Price:</strong> ${product.price}</p>
                                        </div>
                                        <div className="card-footer text-center">
                                            <button className="btn btn-primary btn-sm me-2" onClick={() => addToCart(product)}>Add to Cart</button>
                                            <button className="btn btn-secondary btn-sm" onClick={() => addToWishlist(product)}>Wishlist</button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Categories;
