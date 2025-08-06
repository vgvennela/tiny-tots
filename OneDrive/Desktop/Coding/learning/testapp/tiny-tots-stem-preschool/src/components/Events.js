import React from 'react';
import { FaClock } from 'react-icons/fa';
import './Events.css';

const Events = () => {

  const regularActivities = [
    {
      title: "Daily STEM Circle Time",
      time: "9:30 AM",
      description: "Interactive STEM stories and activities to start the day"
    },
    {
      title: "Outdoor Science Exploration",
      time: "11:00 AM",
      description: "Weather permitting - nature walks and outdoor experiments"
    },
    {
      title: "Engineering Challenges",
      time: "2:00 PM",
      description: "Building and problem-solving activities"
    },
    {
      title: "Mathematics & Patterns",
      time: "3:30 PM",
      description: "Number games, counting activities, and pattern recognition"
    }
  ];

  return (
    <section id="events" className="events">
      <div className="events-container">
        <div className="section-header">
          <h2>Daily Activities</h2>
          <p>Our regular daily schedule includes these engaging STEM activities</p>
        </div>

        <div className="events-content">
          <div className="daily-activities">
            <div className="activities-list">
              {regularActivities.map((activity, index) => (
                <div key={index} className="activity-item">
                  <div className="activity-time">
                    <FaClock />
                    <span>{activity.time}</span>
                  </div>
                  <div className="activity-content">
                    <h4>{activity.title}</h4>
                    <p>{activity.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="events-cta">
            <h3>Stay Connected</h3>
            <p>Don't miss out on our exciting events! Contact us to register or learn more.</p>
            <div className="cta-buttons">
              <button 
                className="primary-button"
                onClick={() => {
                  const element = document.getElementById('location');
                  if (element) {
                    element.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
              >
                Contact Us
              </button>
              <button className="secondary-button">
                Download Calendar
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Events; 