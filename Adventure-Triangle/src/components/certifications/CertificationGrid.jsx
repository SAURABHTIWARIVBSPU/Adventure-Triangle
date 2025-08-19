import React from 'react';
import CertificationCard from './CertificationCard';
import '../../styles/components/CertificationGrid.css';

const CertificationGrid = ({ certifications, title = "Adventure Certifications" }) => {
  return (
    <div className="certification-grid-container">
      <h2 className="certification-grid-title">{title}</h2>
      
      {(!certifications || certifications.length === 0) ? (
        <div className="certification-grid-empty">
          <p>No certifications available at the moment.</p>
        </div>
      ) : (
        <div className="certification-grid">
          {certifications.map(certification => (
            <CertificationCard 
              key={certification.id} 
              certification={certification} 
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default CertificationGrid;