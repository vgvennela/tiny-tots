import React from 'react';
import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaClock, FaCar } from 'react-icons/fa';
import './Location.css';

const Location = () => {
  const openGoogleMaps = () => {
    window.open('https://maps.app.goo.gl/Je9cMVeFKkR4Yt7ZA', '_blank');
  };

  const handlePhoneClick = () => {
    window.open('tel:+12064465702');
  };

  const handleEmailClick = () => {
    window.open('mailto:tinytotsstempreschool@gmail.com');
  };

  return (
    <section id="location" className="location">
      <div className="location-container">
        <div className="section-header">
          <h2>Visit Us</h2>
          <p>Come see our amazing learning environment in person</p>
        </div>

        <div className="location-content">
          <div className="location-info">
            <div className="info-card">
              <div className="info-icon">
                <FaMapMarkerAlt />
              </div>
              <div className="info-content">
                <h3>Address</h3>
                <p>3758 80th Ave Ne</p>
                <p>Marysville, WA 98270</p>
                <button className="map-button" onClick={openGoogleMaps}>
                  View on Google Maps
                </button>
              </div>
            </div>

            <div className="info-card">
              <div className="info-icon">
                <FaPhone />
              </div>
              <div className="info-content">
                <h3>Contact Us</h3>
                <p>(206) 446-5702</p>
                <p>tinytotsstempreschool@gmail.com</p>
                <div className="contact-buttons">
                  <button className="contact-button" onClick={handlePhoneClick}>
                    Call Now
                  </button>
                  <button className="contact-button" onClick={handleEmailClick}>
                    Send Email
                  </button>
                </div>
              </div>
            </div>

            <div className="info-card">
              <div className="info-icon">
                <FaClock />
              </div>
              <div className="info-content">
                <h3>Hours</h3>
                <p>Monday - Friday</p>
                <p>8:30 AM - 5:00 PM</p>
                <p className="note">Extended hours available</p>
              </div>
            </div>
          </div>

          <div className="location-visual">
            <div className="map-placeholder">
              <div className="map-content">
                <FaMapMarkerAlt className="map-icon" />
                <h3>Tiny Tots STEM Preschool</h3>
                <p>Click below to view our location</p>
                <button className="cta-map-button" onClick={openGoogleMaps}>
                  Open in Google Maps
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="visit-info">
          <h3>Plan Your Visit</h3>
          <div className="visit-details">
            <div className="visit-item">
              <FaCar className="visit-icon" />
              <div>
                <h4>Parking</h4>
                <p>Free parking available on-site</p>
              </div>
            </div>
            <div className="visit-item">
              <FaClock className="visit-icon" />
              <div>
                <h4>Tours</h4>
                <p>Schedule a tour to see our facilities</p>
              </div>
            </div>
            <div className="visit-item">
              <FaEnvelope className="visit-icon" />
              <div>
                <h4>Enrollment</h4>
                <p>Contact us to start the enrollment process</p>
              </div>
            </div>
          </div>
        </div>

        <div className="contact-form-section">
          <h3>Get in Touch</h3>
          <p>Have questions? We'd love to hear from you!</p>
          <div className="contact-actions">
            <button className="primary-button" onClick={handlePhoneClick}>
              <FaPhone /> Call Us
            </button>
            <button className="secondary-button" onClick={handleEmailClick}>
              <FaEnvelope /> Email Us
            </button>
            <button className="tertiary-button" onClick={openGoogleMaps}>
              <FaMapMarkerAlt /> Visit Us
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Location; 