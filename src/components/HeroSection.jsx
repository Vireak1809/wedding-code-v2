import React from 'react';

const HeroSection = () => {
  return (
    <section
      className="hero-section"
      style={{
        backgroundImage:
          'url(https://images.unsplash.com/photo-1519741497674-611481863552?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80)',
      }}
    >
      <div className="overlay"></div>
      <div className="hero-content">
        <div className="couple-image-container">
          <img
            src="https://images.unsplash.com/photo-1522673607200-164d1b6ce486?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
            alt="Couple"
            className="couple-image"
          />
          <div className="flower-decoration">🌺</div>
        </div>
        <h1 className="main-title">សិរីសួស្ដីអាពាហ៍ពិពាហ៍</h1>
        <p className="subtitle">សូមអញ្ជើញចូលរួមពិធីមង្គលការ</p>
        <p className="date">២៥ ធ្នូ ២០២៥</p>
        <div className="couple-names">
          <h2>ហុងលី</h2>
          <span className="and">&</span>
          <h2>រីម៉ា</h2>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;