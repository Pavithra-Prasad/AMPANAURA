import React from 'react';

function About() {
    return (
        <div className="page-body p-3">
            <h2 className="text-center mb-4" style={{ color: 'rgb(6, 128, 87)', fontWeight: 'bold' }}>About Us</h2>
            <p style={{ margin: '0 10%', lineHeight: 1.6 }}>
                Welcome to AA & Co. We specialize in providing premium beauty and skincare products.
                Our mission is to deliver the best in beauty while focusing on sustainability and innovation.
            </p>
            <p style={{ margin: '20px 10%', lineHeight: 1.6 }}>
                From luxurious perfumes to highly effective serums and moisturizers, our curated collection
                caters to all your needs. Thank you for choosing AA & Co.
            </p>

            <div className="about-images">
                <img src={process.env.PUBLIC_URL + '/luxury essentials.jpeg'} alt="Luxury Products" />
                <img src={process.env.PUBLIC_URL + '/Skincare.jpeg'} alt="Skincare Essentials" />
                <img src={process.env.PUBLIC_URL + '/Haircare.jpeg'} alt="Haircare" />
            </div>
        </div>
    );
}

export default About;
