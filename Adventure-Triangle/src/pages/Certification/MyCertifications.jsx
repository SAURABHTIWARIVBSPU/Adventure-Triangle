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
    return <div className="my-certifications-empty"><Header />No certifications found.</div>;
  }

  return (
    <div className="my-certifications-container">
      <Header />
      <h2>My Certifications</h2>
      {certifications.map((c, i) => (
        <div key={i} className="my-certification-card">
          <div><b>Title:</b> {c.certificationTitle}</div>
          <div><b>Status:</b> Registered</div>
          <div><b>Date:</b> {new Date(c.date).toLocaleDateString()}</div>
          <div><b>Name:</b> {c.name}</div>
          <div><b>Email:</b> {c.email}</div>
        </div>
      ))}
      <Footer/>
    </div>
  );
} 