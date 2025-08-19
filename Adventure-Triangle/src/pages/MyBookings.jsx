import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import '../styles/components/MyBookings.css';

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    // Load bookings from localStorage
    const savedBookings = JSON.parse(localStorage.getItem('myBookings') || '[]');
    setBookings(savedBookings);
  }, []);

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getStatusBadgeClass = (status) => {
    switch (status?.toLowerCase()) {
      case 'confirmed':
        return 'status-confirmed';
      case 'pending':
        return 'status-pending';
      case 'cancelled':
        return 'status-cancelled';
      case 'completed':
        return 'status-completed';
      default:
        return 'status-default';
    }
  };

  return (
    <div className="my-bookings-page">
      <Header />
      
      <div className="my-bookings-container">
        <h2>My Certification Bookings</h2>
        
        {bookings.length === 0 ? (
          <div className="my-bookings-empty">
            <p>You haven't booked any certifications yet.</p>
            <button 
              className="explore-btn"
              onClick={() => navigate('/certifications')}
            >
              Explore Certifications
            </button>
          </div>
        ) : (
          <div className="my-bookings-list">
            {bookings.map((booking) => (
              <div key={booking.id} className="my-booking-card">
                <div className="my-booking-adventure-info">
                  {booking.image && (
                    <img
                      src={booking.image}
                      alt={booking.title}
                      className="my-booking-adventure-img"
                      onError={(e) => {
                        e.target.src = `https://images.unsplash.com/400x300/?${encodeURIComponent(booking.title)}`;
                      }}
                    />
                  )}
                  <div className="my-booking-adventure-details">
                    <div className="booking-title">
                      <b>{booking.title}</b>
                      <span className={`my-booking-status-badge ${getStatusBadgeClass(booking.status)}`}>
                        {booking.status || 'Confirmed'}
                      </span>
                    </div>
                    <div className="booking-category">{booking.category}</div>
                  </div>
                </div>
                
                <div className="my-booking-details-list">
                  <div>
                    <b>Booking ID:</b> #{booking.id}
                  </div>
                  {booking.duration && (
                    <div>
                      <b>Duration:</b> {booking.duration}
                    </div>
                  )}
                  <div>
                    <b>Booked On:</b> {formatDate(booking.bookingDate)}
                  </div>
                  <div>
                    <b>Amount:</b> {booking.currency || '₹'}{booking.price}
                  </div>
                  {booking.status && (
                    <div>
                      <b>Status:</b> {booking.status}
                    </div>
                  )}
                </div>
                
                <div className="booking-actions">
                  <button 
                    className="view-details-btn"
                    onClick={() => navigate(`/certifications/${booking.certificationId}`)}
                  >
                    View Details
                  </button>
                  {booking.status === 'confirmed' && (
                    <button 
                      className="start-learning-btn"
                      onClick={() => navigate('/my-certifications')}
                    >
                      Start Learning
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      
      <Footer />
    </div>
  );
};

export default MyBookings;