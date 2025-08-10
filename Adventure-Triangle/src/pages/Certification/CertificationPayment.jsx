import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useUser } from '@clerk/clerk-react';
import '../../styles/components/CertificationPayment.css';

export default function CertificationPayment() {
  const { state } = useLocation();
  const { registration, certification } = state || {};
  const { user } = useUser();
  const navigate = useNavigate();

  if (!registration || !certification) {
    return <div>No certification to pay for.</div>;
  }

  const handlePayment = () => {
    const myCerts = JSON.parse(localStorage.getItem('myCertifications') || '[]');
    const registrationWithStatus = {
      ...registration,
      status: 'confirmed',
      paid: true,
      paymentDate: new Date().toISOString(),
    };
    myCerts.push(registrationWithStatus);
    localStorage.setItem('myCertifications', JSON.stringify(myCerts));
    navigate('/my-certifications');
  };

  return (
    <div
      className="certification-payment-container"
      style={{
        minHeight: '100vh',
        display: 'grid',
        placeItems: 'center',
        background:
          'radial-gradient(1200px 800px at 50% -10%, rgba(56,189,248,0.18), transparent 60%), linear-gradient(180deg, #0A0F1A, #0C1423)',
        color: 'white',
        padding: '2rem 1rem',
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: 720,
          borderRadius: 24,
          overflow: 'hidden',
          border: '1px solid rgba(255,255,255,.12)',
          background: 'rgba(255,255,255,.06)',
          backdropFilter: 'blur(12px)',
          boxShadow: '0 16px 60px rgba(0,0,0,.35)',
        }}
      >
        <div
          className="certification-payment-title"
          style={{
            padding: '1.1rem 1.2rem',
            fontWeight: 900,
            fontSize: 24,
            borderBottom: '1px solid rgba(255,255,255,.12)',
            background:
              'linear-gradient(90deg, rgba(34,211,238,.2), rgba(99,102,241,.2))',
          }}
        >
          Certification Payment
        </div>

        <div
          className="certification-payment-details"
          style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, padding: 18 }}
        >
          <div><b>Certification:</b> {certification.title}</div>
          <div><b>Price:</b> ${certification.price}</div>
          <div><b>Name:</b> {registration.name}</div>
          <div><b>Email:</b> {registration.email}</div>
        </div>

        <div style={{ padding: 18, display: 'flex', gap: 12, justifyContent: 'flex-end' }}>
          <button
            className="certification-payment-btn"
            onClick={handlePayment}
            style={{
              padding: '12px 16px',
              borderRadius: 14,
              border: '1px solid rgba(255,255,255,.18)',
              background:
                'linear-gradient(90deg, rgba(255,255,255,.95), rgba(255,255,255,.88))',
              color: '#0B1020',
              fontWeight: 800,
              boxShadow: '0 10px 30px rgba(255,255,255,.2)',
            }}
          >
            Pay & Enroll
          </button>
        </div>
      </div>
    </div>
  );
}
