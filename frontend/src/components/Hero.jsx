import React from 'react';

const Hero = () => {
  return (
    <div 
      className="hero-section" 
      style={{ backgroundImage: `url('/hero.png')` }}
    >
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <h1>Welcome to Arogya Hospitals Lanka</h1>
        <p>Caring for you with compassion and excellence. Your health is our priority.</p>
      </div>
    </div>
  );
};

export default Hero;
