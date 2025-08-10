import React from 'react';
import '../../styles/components/CertificationDetail.css'; // Adjust the import path as necessary

export default function CertificationDetail({ certification, onRegister }) {
  if (!certification) return <div>No certification found.</div>;
  return (
    <div className="certification-detail">
      <img src={certification.image} alt={certification.title} className="certification-detail-img" />
      <div className="certification-detail-content">
        <h2 className="certification-detail-title">{certification.title}</h2>
        <p className="certification-detail-desc">{certification.description}</p>
        <div className="certification-detail-info">
          <div><b>Category:</b> {certification.category}</div>
          <div><b>Requirements:</b> {certification.requirements}</div>
          <div><b>Price:</b> ${certification.price}</div>
          <div><b>Duration:</b> {certification.duration}</div>
        </div>
        <button className="certification-detail-btn" onClick={onRegister}>
          Enroll  Now  
        </button>
      </div>
    </div>
  );
} 