import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { certifications } from '../Data/certification-data';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import '../styles/components/CertificationDetail.css';

const CertificationDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const certification = certifications.find(cert => cert.id === parseInt(id));

  if (!certification) {
    return (
      <div className="certification-detail-page">
        <Header />
        <div className="certification-detail">
          <div className="certification-detail-content">
            <h1>Certification Not Found</h1>
            <p>The certification you're looking for doesn't exist.</p>
            <button 
              className="certification-detail-btn"
              onClick={() => navigate('/certifications')}
            >
              Back to Certifications
            </button>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const handleEnrollClick = () => {
    navigate(`/certifications/${certification.id}/payment`);
  };

  const imageUrl = certification.image || `https://images.unsplash.com/800x400/?${encodeURIComponent(certification.title)}`;

  return (
    <div className="certification-detail-page">
      <Header />
      
      <div className="certification-detail">
        <img
          src={imageUrl}
          alt={certification.title}
          className="certification-detail-img"
          onError={(e) => {
            e.target.src = `https://images.unsplash.com/800x400/?${encodeURIComponent(certification.title)}`;
          }}
        />
        
        <div className="certification-detail-content">
          <h1 className="certification-detail-title">{certification.title}</h1>
          
          {certification.description && (
            <p className="certification-detail-desc">{certification.description}</p>
          )}
          
          <div className="certification-detail-info">
            {certification.category && (
              <div className="detail-info-item">
                <strong>Category:</strong> {certification.category}
              </div>
            )}
            
            {certification.duration && (
              <div className="detail-info-item">
                <strong>Duration:</strong> {certification.duration}
              </div>
            )}
            
            {certification.level && (
              <div className="detail-info-item">
                <strong>Level:</strong> {certification.level}
              </div>
            )}
            
            {certification.location && (
              <div className="detail-info-item">
                <strong>Location:</strong> {certification.location}
              </div>
            )}
            
            {certification.provider && (
              <div className="detail-info-item">
                <strong>Provider:</strong> {certification.provider}
              </div>
            )}
            
            {certification.requirements && (
              <div className="detail-info-item">
                <strong>Requirements:</strong> {certification.requirements}
              </div>
            )}
            
            {certification.rating && (
              <div className="detail-info-item">
                <strong>Rating:</strong> ⭐ {certification.rating}
                {certification.reviewsCount && (
                  <span> ({certification.reviewsCount} reviews)</span>
                )}
              </div>
            )}
            
            {certification.spotsLeft && (
              <div className="detail-info-item">
                <strong>Spots Available:</strong> {certification.spotsLeft} left
              </div>
            )}
            
            {certification.price !== undefined && (
              <div className="detail-info-item price-info">
                <strong>Price:</strong> 
                <span className="price-amount">
                  {certification.currency || '₹'}{certification.price}
                </span>
              </div>
            )}
          </div>
          
          <button 
            className="certification-detail-btn"
            onClick={handleEnrollClick}
            aria-label={`Enroll in ${certification.title}`}
          >
            Enroll Now
          </button>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default CertificationDetail;