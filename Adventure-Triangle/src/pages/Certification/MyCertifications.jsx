import React, { useEffect, useState } from 'react';
import '../../styles/components/MyCertifications.css';
import Header from '../../components/layout/Header'; // Adjust the import path as necessary
import Footer from '../../components/layout/Footer'; // Adjust the import path as necessary

export default function MyCertifications() {
  const [certifications, setCertifications] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem('myCertifications') || '[]');
    setCertifications(stored);
  }, []);

  if (!certifications.length) {
    return (
      <div
        className="my-certifications-empty"
        style={{
          minHeight: '100vh',
          background:
            'radial-gradient(1200px 800px at 50% -10%, rgba(56,189,248,0.18), transparent 60%), linear-gradient(180deg, #0A0F1A, #0C1423)',
          color: 'white',
        }}
      >
        <Header />
        <div style={{ maxWidth: 960, margin: '0 auto', padding: '2rem 1rem', textAlign: 'center' }}>
          No certifications found.
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div
      className="my-certifications-container"
      style={{
        minHeight: '100vh',
        background:
          'radial-gradient(1200px 800px at 50% -10%, rgba(56,189,248,0.18), transparent 60%), linear-gradient(180deg, #0A0F1A, #0C1423)',
        color: 'white',
      }}
    >
      <Header />
      <div style={{ maxWidth: 960, margin: '0 auto', padding: '2rem 1rem 3rem' }}>
        <h2 style={{ margin: 0, fontSize: 32, fontWeight: 900, letterSpacing: .2 }}>My Certifications</h2>

        <div style={{ display: 'grid', gap: 14, marginTop: 16 }}>
          {certifications.map((c, i) => (
            <div
              key={i}
              className="my-certification-card"
              style={{
                borderRadius: 18,
                padding: 16,
                background: 'rgba(255,255,255,.06)',
                border: '1px solid rgba(255,255,255,.12)',
                boxShadow: '0 10px 40px rgba(0,0,0,.25)',
              }}
            >
              <div style={{ display: 'grid', gridTemplateColumns: '1.2fr .8fr', rowGap: 8 }}>
                <div><b>Title:</b> {c.certificationTitle}</div>
                <div><b>Status:</b> Registered</div>
                <div><b>Date:</b> {new Date(c.date).toLocaleDateString()}</div>
                <div><b>Name:</b> {c.name}</div>
                <div><b>Email:</b> {c.email}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <Footer/>
    </div>
  );
}
