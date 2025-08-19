import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import '../styles/components/MyCertifications.css';

const MyCertifications = () => {
  const [certifications, setCertifications] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    // Load certifications from localStorage
    const savedCertifications = JSON.parse(localStorage.getItem('myCertifications') || '[]');
    setCertifications(savedCertifications);
  }, []);

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getProgressColor = (progress) => {
    if (progress >= 80) return '#28a745'; // Green
    if (progress >= 50) return '#ffc107'; // Yellow
    return '#17a2b8'; // Blue
  };

  const getCertificationStatus = (progress, certificateUrl) => {
    if (certificateUrl) return 'Completed';
    if (progress >= 100) return 'Ready for Certificate';
    if (progress > 0) return 'In Progress';
    return 'Not Started';
  };

  const handleDownloadCertificate = (certification) => {
    if (certification.certificateUrl) {
      // In a real app, this would download the certificate
      window.open(certification.certificateUrl, '_blank');
    } else {
      alert('Certificate will be available upon course completion.');
    }
  };

  const handleContinueLearning = (certification) => {
    // In a real app, this would navigate to the learning platform
    navigate(`/certifications/${certification.certificationId}`);
  };

  return (
    <div className="my-certifications-page">
      <Header />
      
      <div className="my-certifications-container">
        <h2 className="my-certifications-title">My Certifications</h2>
        
        <div className="my-certifications-list">
          {certifications.length === 0 ? (
            <div className="my-certifications-empty">
              <p>You haven't enrolled in any certifications yet.</p>
              <button 
                className="explore-btn"
                onClick={() => navigate('/certifications')}
              >
                Explore Certifications
              </button>
            </div>
          ) : (
            <ul>
              {certifications.map((cert) => (
                <li key={cert.id} className="my-certifications-item">
                  <div className="certification-header">
                    <b>{cert.title}</b>
                    <span className="certification-category">{cert.category}</span>
                  </div>
                  
                  <div className="certification-details">
                    <span>Enrolled: {formatDate(cert.enrollmentDate || cert.bookingDate)}</span>
                    {cert.duration && (
                      <span>Duration: {cert.duration}</span>
                    )}
                    <span>Status: {getCertificationStatus(cert.progress || 0, cert.certificateUrl)}</span>
                  </div>
                  
                  {/* Progress Bar */}
                  <div className="progress-section">
                    <div className="progress-label">
                      Progress: {cert.progress || 0}%
                    </div>
                    <div className="progress-bar">
                      <div 
                        className="progress-fill"
                        style={{ 
                          width: `${cert.progress || 0}%`,
                          backgroundColor: getProgressColor(cert.progress || 0)
                        }}
                      ></div>
                    </div>
                  </div>
                  
                  {/* Action Buttons */}
                  <div className="certification-actions">
                    {cert.certificateUrl ? (
                      <button
                        className="download-certificate-btn"
                        onClick={() => handleDownloadCertificate(cert)}
                      >
                        📜 Download Certificate
                      </button>
                    ) : (cert.progress || 0) < 100 ? (
                      <button
                        className="continue-learning-btn"
                        onClick={() => handleContinueLearning(cert)}
                      >
                        📚 Continue Learning
                      </button>
                    ) : (
                      <button
                        className="get-certificate-btn"
                        onClick={() => alert('Certificate generation in progress. You will be notified once ready.')}
                      >
                        🏆 Get Certificate
                      </button>
                    )}
                    
                    <a
                      href={`/certifications/${cert.certificationId}`}
                      className="view-course-link"
                      onClick={(e) => {
                        e.preventDefault();
                        navigate(`/certifications/${cert.certificationId}`);
                      }}
                    >
                      View Course Details
                    </a>
                  </div>
                  
                  {/* Additional Info */}
                  {cert.price && (
                    <div className="certification-price">
                      Amount Paid: {cert.currency || '₹'}{cert.price}
                    </div>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>
        
        {/* Stats Section */}
        {certifications.length > 0 && (
          <div className="certifications-stats">
            <h3>Your Progress</h3>
            <div className="stats-grid">
              <div className="stat-item">
                <div className="stat-number">{certifications.length}</div>
                <div className="stat-label">Total Enrolled</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">
                  {certifications.filter(cert => (cert.progress || 0) > 0).length}
                </div>
                <div className="stat-label">In Progress</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">
                  {certifications.filter(cert => cert.certificateUrl).length}
                </div>
                <div className="stat-label">Completed</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">
                  {Math.round(
                    certifications.reduce((sum, cert) => sum + (cert.progress || 0), 0) / 
                    certifications.length
                  ) || 0}%
                </div>
                <div className="stat-label">Average Progress</div>
              </div>
            </div>
          </div>
        )}
      </div>
      
      <Footer />
    </div>
  );
};

export default MyCertifications;