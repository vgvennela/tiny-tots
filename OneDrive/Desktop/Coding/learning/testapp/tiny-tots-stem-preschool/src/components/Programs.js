import React from 'react';
import { FaFlask, FaCogs, FaCalculator, FaClock, FaCertificate, FaUserGraduate } from 'react-icons/fa';
import './Programs.css';

const Programs = () => {
  const programs = [
    {
      title: "Full-Time Program",
      icon: <FaClock />,
      description: "Comprehensive daily STEM education with extended care options",
      features: [
        "Full-day learning experience",
        "Extended care available",
        "Comprehensive STEM curriculum",
        "Nutritious meals included"
      ]
    },
    {
      title: "Part-Time Program",
      icon: <FaClock />,
      description: "Flexible scheduling for families with different needs",
      features: [
        "Half-day options available",
        "Flexible scheduling",
        "Same quality STEM education",
        "Affordable rates"
      ]
    }
  ];

  const certifications = [
    {
      title: "DYCF Certified",
      icon: <FaCertificate />,
      description: "Department of Youth and Child Development certified facility"
    },
    {
      title: "Individualized Education Program (IEP)",
      icon: <FaUserGraduate />,
      description: "Personalized learning plans for each child's unique needs"
    }
  ];

  return (
    <section id="programs" className="programs">
      <div className="programs-container">
        <div className="section-header">
          <h2>Our Programs</h2>
          <p>Learning Through Play - STEM Based Learning</p>
        </div>

        <div className="enrollment-banner">
          <h3>Now Enrolling 2 to 12 years old</h3>
          <p>Full-Time & Part-Time Programs Available</p>
        </div>

        <div className="programs-grid">
          {programs.map((program, index) => (
            <div key={index} className="program-card">
              <div className="program-header">
                <div className="program-icon">{program.icon}</div>
                <div className="program-info">
                  <h3>{program.title}</h3>
                </div>
              </div>
              <p className="program-description">{program.description}</p>
              <ul className="features-list">
                {program.features.map((feature, idx) => (
                  <li key={idx}>{feature}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="certifications">
          <h3>Our Certifications & Special Programs</h3>
          <div className="certifications-grid">
            {certifications.map((cert, index) => (
              <div key={index} className="certification-card">
                <div className="cert-icon">{cert.icon}</div>
                <h4>{cert.title}</h4>
                <p>{cert.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="stem-focus">
          <h3>STEM Based Learning</h3>
          <div className="stem-areas">
            <div className="stem-area">
              <div className="stem-icon"><FaFlask /></div>
              <h4>Science</h4>
              <p>Hands-on experiments and discovery-based learning</p>
            </div>
            <div className="stem-area">
              <div className="stem-icon"><FaCogs /></div>
              <h4>Engineering</h4>
              <p>Building, designing, and problem-solving activities</p>
            </div>
            <div className="stem-area">
              <div className="stem-icon"><FaCalculator /></div>
              <h4>Mathematics</h4>
              <p>Number sense, patterns, and mathematical thinking</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Programs; 