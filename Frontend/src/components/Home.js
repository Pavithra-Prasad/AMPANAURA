import React, { useState, useEffect } from 'react';

const carouselImages = [
    'banner1.png',
    'banner2.png',
    'banner3.png',
    'banner4.png',
];

function Home() {
    const [currentSlide, setCurrentSlide] = useState(0);

    // Auto-advance every 3 seconds
    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % carouselImages.length);
        }, 3000);
        return () => clearInterval(timer);
    }, []);

    const goToPrev = () => {
        setCurrentSlide((prev) => (prev - 1 + carouselImages.length) % carouselImages.length);
    };

    const goToNext = () => {
        setCurrentSlide((prev) => (prev + 1) % carouselImages.length);
    };

    return (
        <div className="page-body p-3">
            {/* Best Sellers */}
            <div className="best-seller-heading">
                <h2>Best Sellers</h2>
            </div>

            <div className="container mt-4">
                <div className="row">
                    <div className="col-md-4">
                        <div className="card">
                            <img src={process.env.PUBLIC_URL + '/aesthetic-serum-bottle 3.jpg'} className="card-img-top" alt="Serum" />
                            <div className="card-body">
                                <h5 className="card-title">Bottle Label MockUp</h5>
                                <p className="card-text">Serum which helps to fight acne marks</p>
                                <p className="card-text"><small className="text-muted">Last updated 3 mins ago</small></p>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-4">
                        <div className="card">
                            <img src={process.env.PUBLIC_URL + '/shampoo.jpg'} className="card-img-top" alt="Shampoo" />
                            <div className="card-body">
                                <h5 className="card-title">Necessaire</h5>
                                <p className="card-text">Rosemary Shampoo</p>
                                <p className="card-text"><small className="text-muted">Last updated 3 mins ago</small></p>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-4">
                        <div className="card">
                            <img src={process.env.PUBLIC_URL + '/Moist.jpg'} className="card-img-top" alt="Moisturizer" />
                            <div className="card-body">
                                <h5 className="card-title">Honest</h5>
                                <p className="card-text">The Daily Calm LightWeight Moisturizer</p>
                                <p className="card-text"><small className="text-muted">Last updated 3 mins ago</small></p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* React-controlled Carousel */}
            <div className="carousel-wrapper mt-4">
                <div className="carousel-slide">
                    <img
                        src={process.env.PUBLIC_URL + '/' + carouselImages[currentSlide]}
                        alt={`Slide ${currentSlide + 1}`}
                    />
                </div>
                <button className="carousel-btn carousel-btn-prev" onClick={goToPrev}>❮</button>
                <button className="carousel-btn carousel-btn-next" onClick={goToNext}>❯</button>
                <div className="carousel-dots">
                    {carouselImages.map((_, i) => (
                        <span
                            key={i}
                            className={`carousel-dot ${i === currentSlide ? 'active' : ''}`}
                            onClick={() => setCurrentSlide(i)}
                        ></span>
                    ))}
                </div>
            </div>

            {/* Accordion */}
            <div className="container mt-4">
                <div className="accordion" id="productAccordion">
                    <div className="accordion-item">
                        <h2 className="accordion-header">
                            <button className="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne">
                                Bottle Label MockUp
                            </button>
                        </h2>
                        <div id="collapseOne" className="accordion-collapse collapse show" data-bs-parent="#productAccordion">
                            <div className="accordion-body">
                                <strong>Serum which helps to fight acne marks.</strong> Exfoliates the skin and unclogs pores, which can help reduce the occurrence of future breakouts while fading marks.
                            </div>
                        </div>
                    </div>
                    <div className="accordion-item">
                        <h2 className="accordion-header">
                            <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseTwo">
                                Necessaire
                            </button>
                        </h2>
                        <div id="collapseTwo" className="accordion-collapse collapse" data-bs-parent="#productAccordion">
                            <div className="accordion-body">
                                <strong>Rosemary helps growing new hair.</strong> Rosemary shampoo can improve hair texture by strengthening the hair shaft, resulting in smoother, shinier hair.
                            </div>
                        </div>
                    </div>
                    <div className="accordion-item">
                        <h2 className="accordion-header">
                            <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseThree">
                                Honest
                            </button>
                        </h2>
                        <div id="collapseThree" className="accordion-collapse collapse" data-bs-parent="#productAccordion">
                            <div className="accordion-body">
                                <strong>The Daily Calm LightWeight Moisturizer.</strong> A lightweight moisturizer provides just the right amount of hydration, preventing the skin from producing excess oil.
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Home;
