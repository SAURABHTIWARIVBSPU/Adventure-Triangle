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
    <div
      className="certification-grid-container"
      style={{
        minHeight: '100vh',
        background:
          'radial-gradient(1200px 800px at 50% -10%, rgba(56,189,248,0.18), transparent 60%), linear-gradient(180deg, #0A0F1A, #0C1423)',
        color: 'white',
      }}
    >
      <Header />
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '2rem 1rem 3rem' }}>
        <div style={{ textAlign: 'center', marginBottom: 18 }}>
          <h2
            className="certification-grid-title"
            style={{
              margin: 0,
              fontSize: 36,
              fontWeight: 900,
              letterSpacing: .2,
              backgroundImage: 'linear-gradient(90deg, #fff, #e5ecff)',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              color: 'transparent',
            }}
          >
            Adventure Certifications
          </h2>
          <p style={{ color: 'rgba(255,255,255,.8)', marginTop: 8 }}>
            Upskill for the wild—choose your path and get certified.
          </p>
        </div>

        <div style={{ margin: '1rem 0 1.25rem' }}>
          <CertificationSearchBar />
        </div>

        {filteredCerts.length === 0 ? (
          <div style={{ textAlign: 'center', margin: '2rem 0', color: 'rgba(255,255,255,.7)' }}>
            No certifications available.
          </div>
        ) : (
          <div
            className="certification-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
              gap: 18,
            }}
          >
            {filteredCerts.map(cert => (
              <CertificationCard key={cert.id} certification={cert} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
