import React, { useState, useEffect } from 'react';
import { FaStar, FaGoogle, FaQuoteLeft, FaQuoteRight } from 'react-icons/fa';
import './Reviews.css';

const Reviews = () => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  // Mock Google Reviews data - in a real implementation, you would fetch this from Google Places API
  const mockReviews = [
    {
      id: 1,
      author_name: "Alex G",
      rating: 5,
      text: "Mrs. Sai is a literal godsend. Our 3 year old li’l dude is simply one of those kiddos that need a little extra time and attention. He was born angry haha and did his best on the daily to stay that way. Unfortunately, that attitude can be detrimental to his learning. The moment he began attending class with Mrs. Sai his outlook was changed for good. Mrs. Sai must have an endless amount of patience, because our little guy comes home each day telling us about all the new things he’s learned and new friends he's made from her class.",
      time: "2 weeks ago",
      
    },
    {
      id: 2,
      author_name: "Michael Chen",
      rating: 5,
      text: "The best preschool in Marysville! My son has grown so much in confidence and curiosity. The STEM activities are engaging and age-appropriate. Highly recommend!",
      time: "1 month ago",
      
    },
    {
      id: 3,
      author_name: "Ashwini",
      rating: 5,
      text: "Our 3 year old goes to this day care and they offers a wide variety of activities that keep the children engaged and stimulated throughout the day. They have a good balance of structured learning and free play, which helps kids develop both socially and academically",
      time: "3 weeks ago",
     
    },
    {
      id: 4,
      author_name: "Sai",
      rating: 5,
      text: "For More reviews, please visit our Google Business Page ",
      time: "1 month ago",
      
    },
    
  ];

  useEffect(() => {
    // Simulate API call delay
    const timer = setTimeout(() => {
      setReviews(mockReviews);
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const renderStars = (rating) => {
    return [...Array(5)].map((_, index) => (
      <FaStar
        key={index}
        className={`star ${index < rating ? 'filled' : 'empty'}`}
      />
    ));
  };

  if (loading) {
    return (
      <section id="reviews" className="reviews">
        <div className="reviews-container">
          <div className="section-header">
            <h2>Parent Reviews</h2>
            <p>What families say about Tiny Tots STEM Preschool</p>
          </div>
          <div className="loading">Loading reviews...</div>
        </div>
      </section>
    );
  }

  return (
    <section id="reviews" className="reviews">
      <div className="reviews-container">
        <div className="section-header">
          <h2>Parent Reviews</h2>
          <p>What families say about Tiny Tots STEM Preschool</p>
          <div className="google-badge">
            <FaGoogle className="google-icon" />
            <span>Google Reviews</span>
          </div>
        </div>

        <div className="reviews-stats">
          <div className="overall-rating">
            <div className="rating-number">5.0</div>
            <div className="rating-stars">
              {renderStars(5)}
            </div>
            <div className="rating-text">Overall Rating</div>
            <div className="review-count">Based on {reviews.length} reviews</div>
          </div>
        </div>

        <div className="reviews-grid">
          {reviews.map((review) => (
            <div key={review.id} className="review-card">
              <div className="review-header">
                                 <div className="reviewer-info">
                   <div className="reviewer-photo">
                     {review.author_name.charAt(0).toUpperCase()}
                   </div>
                   <div className="reviewer-details">
                    <h4>{review.author_name}</h4>
                    <div className="review-rating">
                      {renderStars(review.rating)}
                    </div>
                    <span className="review-time">{review.time}</span>
                  </div>
                </div>
                <FaGoogle className="google-review-icon" />
              </div>
              
              <div className="review-content">
                <FaQuoteLeft className="quote-icon quote-left" />
                <p>{review.text}</p>
                <FaQuoteRight className="quote-icon quote-right" />
              </div>
            </div>
          ))}
        </div>

        <div className="reviews-cta">
          <h3>Share Your Experience</h3>
          <p>Help other families discover the amazing learning environment at Tiny Tots STEM Preschool</p>
          <a 
            href="https://www.google.com/search?q=Tiny+Tots+STEM+Preschool+Marysville+WA" 
            target="_blank" 
            rel="noopener noreferrer"
            className="review-button"
          >
            <FaGoogle />
            Write a Google Review
          </a>
        </div>
      </div>
    </section>
  );
};

export default Reviews; 