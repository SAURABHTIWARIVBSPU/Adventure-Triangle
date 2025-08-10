import React from 'react';
import '../../styles/components/CertificationCard.css';
import { useNavigate } from 'react-router-dom';

export default function CertificationCard({ certification }) {
  const navigate = useNavigate();
  return (
    <div className="certification-card shadow-lg rounded-lg overflow-hidden flex flex-col items-center bg-white">
      <img
        src={certification.image}
        alt={certification.title}
        className="certification-card-img w-full h-40 object-cover"
      />
      <div className="certification-card-content p-4 w-full flex flex-col items-center">
        <h3 className="certification-card-title text-xl font-bold mb-2 text-center">
          {certification.title}
        </h3>
        <div className="certification-card-category text-sm text-gray-500 mb-4">
          {certification.category}
        </div>
        <button
          className="certification-card-btn bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
          onClick={() => navigate(`/certifications/${certification.id}`)}
        >
          View Details
        </button>
      </div>
    </div>
  );
}