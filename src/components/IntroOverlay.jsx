import React from 'react';

const IntroOverlay = ({ onOpen }) => {
  return (
    <div
      className="intro-overlay"
      style={{
        backgroundImage:
          'url(https://images.unsplash.com/photo-1523438885200-e635ba2c371e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80)',
      }}
    >
      <div className="intro-overlay-dark"></div>
      <div className="intro-container">
        <div className="intro-content">
          <h1 className="intro-title">សិរីសួស្ដីអាពាហ៍ពិពាហ៍</h1>
          <p>ហុងលី ❤️ រីម៉ា</p>
        </div>
        <div className="intro-decoration">
          <span className="flower">🌸</span>
        </div>
        <button className="intro-button" onClick={onOpen}>
          បើកធៀប
        </button>
      </div>
    </div>
  );
};

export default IntroOverlay;