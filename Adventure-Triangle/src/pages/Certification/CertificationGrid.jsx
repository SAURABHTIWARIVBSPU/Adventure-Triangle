import React from 'react';
import { certifications } from '../../Data/certification-data'; // Adjust the import path as necessary
import CertificationCard from '.././Certification/CertificationCard'; // Adjust the import path as necessary
import '../../styles/components/CertificationGrid.css';// Adjust the import path as necessary
import CertificationSearchBar from '../Certification/CertificationSearchBar';
import { useCertification } from '../../context/CertificationContext'; // Adjust the import path as necessary
import Header from '../../components/layout/Header'; // Adjust the import path as necessary

export default function CertificationGrid() {
  const { searchTerm, activeCategory } = useCertification();

  const filteredCerts = certifications.filter(cert => {
    const matchesCategory = activeCategory === 'All' || cert.category === activeCategory;
    const matchesSearch = cert.title.toLowerCase().includes(searchTerm.toLowerCase()) || cert.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="certification-grid-container">
      <Header />
      <h2 className="certification-grid-title">Adventure Certifications</h2>
      <CertificationSearchBar />
      {filteredCerts.length === 0 ? (
        <div style={{ textAlign: 'center', margin: '2rem 0', color: '#888' }}>
          No certifications available.
        </div>
      ) : (
        <div className="certification-grid">
          {filteredCerts.map(cert => (
            <CertificationCard key={cert.id} certification={cert} />
          ))}
        </div>
      )}
    </div>
  );
} 