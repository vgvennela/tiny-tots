import React, { useState } from 'react';
import { FaChevronLeft, FaChevronRight, FaTimes } from 'react-icons/fa';
import './Gallery.css';

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  const galleryImages = [
    {
      id: 1,
      title: "Our Learning Environment",
      description: "Bright, welcoming classrooms designed for exploration and discovery",
      category: "Facility",
      imageUrl: "/images/classroom-1.jpg",
      placeholder: "🏫"
    },
    {
      id: 2,
      title: "STEM Activities in Action",
      description: "Children engaged in hands-on science experiments and learning",
      category: "Activities",
      imageUrl: "/images/stem-activities.jpg",
      placeholder: "🔬"
    },
    {
      id: 3,
      title: "Outdoor Learning Space",
      description: "Our beautiful outdoor area for nature exploration and play",
      category: "Outdoor",
      imageUrl: "/images/outdoor-space.jpg",
      placeholder: "🌳"
    },
    {
      id: 4,
      title: "Creative Learning Centers",
      description: "Dedicated spaces for art, building, and imaginative play",
      category: "Learning Centers",
      imageUrl: "/images/learning-centers.jpg",
      placeholder: "🎨"
    },
    {
      id: 5,
      title: "Happy Children Learning",
      description: "Smiling faces showing the joy of discovery and learning",
      category: "Children",
      imageUrl: "/images/happy-children.jpg",
      placeholder: "😊"
    },
    {
      id: 6,
      title: "Teacher-Child Interaction",
      description: "Our caring teachers guiding children through learning experiences",
      category: "Teachers",
      imageUrl: "/images/teacher-interaction.jpg",
      placeholder: "👩‍🏫"
    }
  ];

  const openModal = (image) => {
    setSelectedImage(image);
  };

  const closeModal = () => {
    setSelectedImage(null);
  };

  const nextImage = () => {
    const currentIndex = galleryImages.findIndex(img => img.id === selectedImage.id);
    const nextIndex = (currentIndex + 1) % galleryImages.length;
    setSelectedImage(galleryImages[nextIndex]);
  };

  const prevImage = () => {
    const currentIndex = galleryImages.findIndex(img => img.id === selectedImage.id);
    const prevIndex = currentIndex === 0 ? galleryImages.length - 1 : currentIndex - 1;
    setSelectedImage(galleryImages[prevIndex]);
  };

  return (
    <section id="gallery" className="gallery">
      <div className="gallery-container">
        <div className="section-header">
          <h2>Gallery</h2>
          <p>Take a peek at our amazing learning environment and activities</p>
        </div>

        <div className="gallery-grid">
          {galleryImages.map((image) => (
            <div 
              key={image.id} 
              className="gallery-item"
              onClick={() => openModal(image)}
            >
              <div className="image-container">
                <img 
                  src={image.imageUrl} 
                  alt={image.title}
                  className="gallery-image"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'flex';
                  }}
                />
                <div className="image-placeholder">
                  <span className="placeholder-emoji">{image.placeholder}</span>
                </div>
              </div>
              <div className="image-info">
                <h3>{image.title}</h3>
                <p>{image.description}</p>
                <span className="category">{image.category}</span>
              </div>
            </div>
          ))}
        </div>

        {selectedImage && (
          <div className="modal-overlay" onClick={closeModal}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <button className="modal-close" onClick={closeModal}>
                <FaTimes />
              </button>
              
              <div className="modal-image">
                <img 
                  src={selectedImage.imageUrl} 
                  alt={selectedImage.title}
                  className="modal-gallery-image"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'flex';
                  }}
                />
                <div className="modal-placeholder">
                  <span className="modal-emoji">{selectedImage.placeholder}</span>
                </div>
              </div>
              
              <div className="modal-info">
                <h3>{selectedImage.title}</h3>
                <p>{selectedImage.description}</p>
                <span className="modal-category">{selectedImage.category}</span>
              </div>
              
              <button className="modal-nav prev" onClick={prevImage}>
                <FaChevronLeft />
              </button>
              <button className="modal-nav next" onClick={nextImage}>
                <FaChevronRight />
              </button>
            </div>
          </div>
        )}

        <div className="gallery-categories">
          <h3>Photo Categories</h3>
          <div className="category-tags">
            <span className="tag">Facility</span>
            <span className="tag">Activities</span>
            <span className="tag">Outdoor</span>
            <span className="tag">Learning Centers</span>
            <span className="tag">Children</span>
            <span className="tag">Teachers</span>
          </div>
        </div>

        <div className="gallery-cta">
          <h3>See More of Our Amazing Learning Environment</h3>
          <p>Schedule a tour to experience our facilities in person</p>
          <button 
            className="tour-button"
            onClick={() => {
              const element = document.getElementById('location');
              if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
              }
            }}
          >
            Schedule a Tour
          </button>
        </div>
      </div>
    </section>
  );
};

export default Gallery; 