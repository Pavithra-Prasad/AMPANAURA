import React from 'react';

function Footer() {
    return (
        <footer className="app-footer text-center" style={{ backgroundColor: 'rgb(139, 183, 150)', color: 'white', marginTop: '40px' }}>
            <div className="footer-content">
                <h3>AA & Co.</h3>
                <p>Contact here:</p>
                <div className="container p-4 pb-0">
                    <section className="mb-4">
                        <a className="btn text-white btn-floating m-1" style={{ backgroundColor: '#3b5998' }} href="https://www.facebook.com" target="_blank" rel="noreferrer">
                            <i className="fab fa-facebook-f"></i>
                        </a>
                        <a className="btn text-white btn-floating m-1" style={{ backgroundColor: '#55acee' }} href="https://twitter.com" target="_blank" rel="noreferrer">
                            <i className="fab fa-twitter"></i>
                        </a>
                        <a className="btn text-white btn-floating m-1" style={{ backgroundColor: '#dd4b39' }} href="https://google.com" target="_blank" rel="noreferrer">
                            <i className="fab fa-google"></i>
                        </a>
                        <a className="btn text-white btn-floating m-1" style={{ backgroundColor: '#ac2bac' }} href="https://instagram.com" target="_blank" rel="noreferrer">
                            <i className="fab fa-instagram"></i>
                        </a>
                        <a className="btn text-white btn-floating m-1" style={{ backgroundColor: '#0082ca' }} href="https://linkedin.com" target="_blank" rel="noreferrer">
                            <i className="fab fa-linkedin-in"></i>
                        </a>
                    </section>
                </div>
                <div className="text-center p-3" style={{ backgroundColor: 'rgb(139, 183, 150)', color: 'white' }}>
                    © 2024 Copyright: <a className="text-white" href="#top">All Copyright Reserved</a>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
