import React from 'react';
import { FaGraduationCap, FaPhone, FaEnvelope, FaMapMarkerAlt, FaFacebook, FaInstagram, FaTwitter } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-section">
            <div className="footer-logo">
              <FaGraduationCap className="footer-logo-icon" />
              <h3>Tiny Tots STEM Preschool</h3>
            </div>
            <p>
              Nurturing curious minds through playful STEM education for children ages 2-6. 
              Building the foundation for lifelong learning and success.
            </p>
            <div className="social-links">
              <a href="#" className="social-link">
                <FaFacebook />
              </a>
              <a href="#" className="social-link">
                <FaInstagram />
              </a>
              <a href="#" className="social-link">
                <FaTwitter />
              </a>
            </div>
          </div>

          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul className="footer-links">
              <li><button onClick={() => scrollToSection('home')}>Home</button></li>
              <li><button onClick={() => scrollToSection('about')}>About Us</button></li>
              <li><button onClick={() => scrollToSection('programs')}>Programs</button></li>
              <li><button onClick={() => scrollToSection('location')}>Contact</button></li>
              <li><button onClick={() => scrollToSection('gallery')}>Gallery</button></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Programs</h4>
            <ul className="footer-links">
              <li>Full-Time Program</li>
              <li>Part-Time Program</li>
              <li>Ages 2-12 years</li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Contact Info</h4>
            <div className="contact-info">
              <div className="contact-item">
                <FaMapMarkerAlt className="contact-icon" />
                <div>
                  <p>3758 80th Ave Ne</p>
                  <p>Marysville, WA 98270</p>
                </div>
              </div>
              <div className="contact-item">
                <FaPhone className="contact-icon" />
                <div>
                  <p>(206) 446-5702</p>
                  <p>tinytotsstempreschool@gmail.com</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-bottom-content">
            <p>&copy; 2025 Tiny Tots STEM Preschool. All rights reserved.</p>
            <div className="footer-bottom-links">
              <button onClick={() => scrollToTop()}>Back to Top</button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer; 