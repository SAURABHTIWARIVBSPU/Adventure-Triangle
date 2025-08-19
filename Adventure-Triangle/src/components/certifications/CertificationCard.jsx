import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../../styles/components/CertificationCard.css';

const CertificationCard = ({ certification }) => {
  const navigate = useNavigate();

  const handleCardClick = () => {
    navigate(`/certifications/${certification.id}`);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleCardClick();
    }
  };

  // Fallback image if none provided
  const imageUrl = certification.image || `https://images.unsplash.com/800x400/?${encodeURIComponent(certification.title || 'adventure certification')}`;
  
  // Clamp title to 2 lines
  const clampedTitle = certification.title || 'Adventure Certification';
  
  return (
    <div 
      className="certification-card"
      onClick={handleCardClick}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="button"
      aria-label={`View details for ${clampedTitle}`}
    >
      <div className="certification-card-img-container">
        <img
          src={imageUrl}
          alt={clampedTitle}
          className="certification-card-img"
          loading="lazy"
          onError={(e) => {
            e.target.src = `https://images.unsplash.com/800x400/?${encodeURIComponent(clampedTitle)}`;
          }}
        />
      </div>
      
      <div className="certification-card-content">
        <h3 className="certification-card-title" title={clampedTitle}>
          {clampedTitle}
        </h3>
        
        {certification.category && (
          <span className="certification-card-category">
            {certification.category}
          </span>
        )}
        
        <div className="certification-card-meta">
          {certification.rating && (
            <div className="certification-card-rating">
              <span className="rating-stars">⭐</span>
              <span className="rating-value">{certification.rating}</span>
              {certification.reviewsCount && (
                <span className="rating-reviews">({certification.reviewsCount})</span>
              )}
            </div>
          )}
          
          {certification.duration && (
            <div className="certification-card-duration">
              <span className="duration-icon">⏱️</span>
              <span>{certification.duration}</span>
            </div>
          )}
          
          {certification.level && (
            <div className="certification-card-level">
              <span className="level-badge level-{certification.level?.toLowerCase()}">{certification.level}</span>
            </div>
          )}
          
          {certification.location && (
            <div className="certification-card-location">
              <span className="location-icon">📍</span>
              <span>{certification.location}</span>
            </div>
          )}
          
          {certification.provider && (
            <div className="certification-card-provider">
              <span className="provider-label">by</span>
              <span className="provider-name">{certification.provider}</span>
            </div>
          )}
          
          {certification.spotsLeft && (
            <div className="certification-card-spots">
              <span className="spots-label">{certification.spotsLeft} spots left</span>
            </div>
          )}
        </div>
        
        <div className="certification-card-footer">
          {certification.price !== undefined && (
            <div className="certification-card-price">
              <span className="price-currency">{certification.currency || '₹'}</span>
              <span className="price-amount">{certification.price}</span>
            </div>
          )}
          
          <button 
            className="certification-card-btn"
            onClick={(e) => {
              e.stopPropagation();
              handleCardClick();
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                e.stopPropagation();
                handleCardClick();
              }
            }}
            aria-label={`View details for ${clampedTitle}`}
          >
            View Details
          </button>
        </div>
      </div>
    </div>
  );
};

export default CertificationCard;