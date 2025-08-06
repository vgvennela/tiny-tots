import React from 'react';
import { FaLightbulb, FaUsers, FaGraduationCap, FaSmile } from 'react-icons/fa';
import './About.css';

const About = () => {
  return (
    <section id="about" className="about">
      <div className="about-container">
        <div className="section-header">
          <h2>About Tiny Tots STEM Preschool</h2>
          <p>Nurturing curious minds through playful STEM education</p>
        </div>

        <div className="about-content">
          <div className="about-text">
            <div className="about-card">
              <div className="card-icon">
                <FaLightbulb />
              </div>
              <h3>Our Philosophy</h3>
              <p>
                At Tiny Tots STEM, we believe every child is a natural scientist, engineer, and mathematician. 
                Our play-based approach combines curiosity with structured learning to create a foundation 
                for lifelong success in STEM fields.
              </p>
            </div>

            <div className="about-card">
              <div className="card-icon">
                <FaUsers />
              </div>
              <h3>Age-Appropriate Learning</h3>
              <p>
                We serve children ages 2-6, with curriculum specifically designed for each developmental stage. 
                From sensory exploration for toddlers to hands-on experiments for preschoolers, 
                every activity is age-appropriate and engaging.
              </p>
            </div>

            <div className="about-card">
              <div className="card-icon">
                <FaGraduationCap />
              </div>
              <h3>STEM-Focused Curriculum</h3>
              <p>
                Our curriculum integrates Science, Technology, Engineering, and Mathematics through 
                interactive activities, experiments, and creative projects. Children learn critical 
                thinking, problem-solving, and collaboration skills.
              </p>
            </div>

            <div className="about-card">
              <div className="card-icon">
                <FaSmile />
              </div>
              <h3>Safe & Nurturing Environment</h3>
              <p>
                We provide a warm, safe environment where children feel confident to explore, 
                ask questions, and make discoveries. Our experienced teachers are passionate 
                about early childhood STEM education.
              </p>
            </div>
          </div>

          <div className="about-stats">
            <div className="stat">
              <h3>2-6</h3>
              <p>Age Range</p>
            </div>
            <div className="stat">
              <h3>Small</h3>
              <p>Group Sizes</p>
            </div>
            <div className="stat">
              <h3>100%</h3>
              <p>STEM-Focused</p>
            </div>
            <div className="stat">
              <h3>Certified</h3>
              <p>Teachers</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About; 