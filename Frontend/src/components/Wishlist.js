import React, { useState, useEffect } from 'react';

function Wishlist() {
    const [wishlist, setWishlist] = useState([]);

    useEffect(() => {
        const stored = JSON.parse(localStorage.getItem('wishlist')) || [];
        setWishlist(stored);
    }, []);

    const removeItem = (index) => {
        const updated = [...wishlist];
        updated.splice(index, 1);
        setWishlist(updated);
        localStorage.setItem('wishlist', JSON.stringify(updated));
    };

    return (
        <div className="page-body p-3">
            <div className="container wishlist-container">
                <h2 className="text-center mb-4">Your Wish List</h2>
                {wishlist.length === 0 ? (
                    <p className="text-center">Your wishlist is empty!</p>
                ) : (
                    wishlist.map((item, index) => (
                        <div className="wishlist-item" key={index}>
                            <img src={process.env.PUBLIC_URL + '/' + item.img} alt={item.name} />
                            <div className="details">
                                <h5>{item.name}</h5>
                                <p>${item.price}</p>
                            </div>
                            <button className="btn btn-danger btn-sm" onClick={() => removeItem(index)}>Remove</button>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}

export default Wishlist;
