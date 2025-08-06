import React from 'react';
import { FaRocket, FaHeart, FaStar } from 'react-icons/fa';
import './Hero.css';

const Hero = () => {
  const scrollToContact = () => {
    const element = document.getElementById('location');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="hero">
      <div className="hero-container">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              Welcome to <span className="">Tiny Tots STEM Preschool</span>
            </h1>
            <p className="hero-subtitle">
              Where little minds discover big possibilities through Science, Technology, Engineering, and Math!
            </p>
            <p className="hero-description">
              Ages 2-6 • Playful Learning • STEM-Focused Curriculum
            </p>
            
            <div className="hero-features">
              <div className="feature">
                <FaRocket className="feature-icon" />
                <span>Innovative Learning</span>
              </div>
              <div className="feature">
                <FaHeart className="feature-icon" />
                <span>Nurturing Environment</span>
              </div>
              <div className="feature">
                <FaStar className="feature-icon" />
                <span>Excellence in Education</span>
              </div>
            </div>

            <button className="cta-button" onClick={scrollToContact}>
              Enroll Today!
            </button>
          </div>
          
          <div className="hero-visual">
            <div className="floating-shapes">
              <div className="shape shape-1">🔬</div>
              <div className="shape shape-2">🧮</div>
              <div className="shape shape-3">🔧</div>
              <div className="shape shape-4">💻</div>
              <div className="shape shape-5">🧪</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero; 