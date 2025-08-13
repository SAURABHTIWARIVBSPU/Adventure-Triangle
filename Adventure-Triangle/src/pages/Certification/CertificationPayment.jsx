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
    // Simulate payment success, then save certification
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
    <div className="certification-payment-container">
      <h2 className="certification-payment-title">Certification Payment</h2>
      <div className="certification-payment-details">
        <div><b>Certification:</b> {certification.title}</div>
        <div><b>Price:</b> ${certification.price}</div>
        <div><b>Name:</b> {registration.name}</div>
        <div><b>Email:</b> {registration.email}</div>
      </div>
      <button className="certification-payment-btn" onClick={handlePayment}>
        Pay & Enroll
      </button>
    </div>
  );
} 