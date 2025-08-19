import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { certifications } from '../Data/certification-data';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import '../styles/components/CertificationPayment.css';

const CertificationPayment = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);
  
  const certification = certifications.find(cert => cert.id === parseInt(id));

  if (!certification) {
    return (
      <div className="certification-payment-page">
        <Header />
        <div className="certification-payment-container">
          <h1>Certification Not Found</h1>
          <p>The certification you're trying to pay for doesn't exist.</p>
          <button 
            className="certification-payment-btn"
            onClick={() => navigate('/certifications')}
          >
            Back to Certifications
          </button>
        </div>
        <Footer />
      </div>
    );
  }

  const handlePayment = async () => {
    setIsProcessing(true);
    
    // Simulate payment processing
    setTimeout(() => {
      // Save to localStorage for now (in real app, this would be API call)
      const existingBookings = JSON.parse(localStorage.getItem('myBookings') || '[]');
      const newBooking = {
        id: Date.now(),
        certificationId: certification.id,
        title: certification.title,
        category: certification.category,
        duration: certification.duration,
        price: certification.price,
        currency: certification.currency || '₹',
        bookingDate: new Date().toISOString(),
        status: 'confirmed',
        image: certification.image
      };
      
      existingBookings.push(newBooking);
      localStorage.setItem('myBookings', JSON.stringify(existingBookings));
      
      // Also add to certifications
      const existingCertifications = JSON.parse(localStorage.getItem('myCertifications') || '[]');
      existingCertifications.push({
        ...newBooking,
        enrollmentDate: new Date().toISOString(),
        progress: 0,
        certificateUrl: null
      });
      localStorage.setItem('myCertifications', JSON.stringify(existingCertifications));
      
      setIsProcessing(false);
      
      // Navigate to bookings page
      navigate('/my-bookings');
    }, 2000);
  };

  return (
    <div className="certification-payment-page">
      <Header />
      
      <div className="certification-payment-container">
        <h1 className="certification-payment-title">Complete Your Enrollment</h1>
        
        <div className="certification-payment-details">
          <div className="payment-summary">
            <h3>Certification Summary</h3>
            <div className="summary-item">
              <strong>Title:</strong> {certification.title}
            </div>
            {certification.category && (
              <div className="summary-item">
                <strong>Category:</strong> {certification.category}
              </div>
            )}
            {certification.duration && (
              <div className="summary-item">
                <strong>Duration:</strong> {certification.duration}
              </div>
            )}
            {certification.level && (
              <div className="summary-item">
                <strong>Level:</strong> {certification.level}
              </div>
            )}
            {certification.provider && (
              <div className="summary-item">
                <strong>Provider:</strong> {certification.provider}
              </div>
            )}
          </div>
          
          <div className="payment-breakdown">
            <h3>Payment Breakdown</h3>
            <div className="breakdown-item">
              <span>Certification Fee:</span>
              <span>{certification.currency || '₹'}{certification.price}</span>
            </div>
            <div className="breakdown-item">
              <span>Processing Fee:</span>
              <span>{certification.currency || '₹'}0</span>
            </div>
            <div className="breakdown-total">
              <span><strong>Total Amount:</strong></span>
              <span><strong>{certification.currency || '₹'}{certification.price}</strong></span>
            </div>
          </div>
          
          <div className="payment-form">
            <h3>Payment Information</h3>
            <p>This is a demo payment form. In a real application, you would integrate with a payment gateway like Stripe, Razorpay, or PayPal.</p>
            
            <div className="form-group">
              <label htmlFor="card-number">Card Number</label>
              <input
                type="text"
                id="card-number"
                placeholder="1234 5678 9012 3456"
                className="payment-input"
                disabled={isProcessing}
              />
            </div>
            
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="expiry">Expiry Date</label>
                <input
                  type="text"
                  id="expiry"
                  placeholder="MM/YY"
                  className="payment-input"
                  disabled={isProcessing}
                />
              </div>
              <div className="form-group">
                <label htmlFor="cvv">CVV</label>
                <input
                  type="text"
                  id="cvv"
                  placeholder="123"
                  className="payment-input"
                  disabled={isProcessing}
                />
              </div>
            </div>
            
            <div className="form-group">
              <label htmlFor="cardholder">Cardholder Name</label>
              <input
                type="text"
                id="cardholder"
                placeholder="John Doe"
                className="payment-input"
                disabled={isProcessing}
              />
            </div>
          </div>
        </div>
        
        <button 
          className="certification-payment-btn"
          onClick={handlePayment}
          disabled={isProcessing}
          aria-label={`Pay ${certification.currency || '₹'}${certification.price} for ${certification.title}`}
        >
          {isProcessing ? 'Processing Payment...' : `Pay ${certification.currency || '₹'}${certification.price}`}
        </button>
        
        <div className="payment-security">
          <p>🔒 Your payment information is secure and encrypted</p>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default CertificationPayment;