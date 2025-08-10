import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { useOnboarding } from "../../context/OnboardingContext";

const Container = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: #f8fafc;
  font-family: 'Inter', sans-serif;
`;

const Header = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.5rem 2rem;
  background: white;
  box-shadow: 0 2px 15px rgba(0,0,0,0.05);

  @media (max-width: 768px) {
    padding: 1rem;
  }
`;

const MainContent = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 3rem 1rem;
  max-width: 800px;
  margin: 0 auto;
`;

const Input = styled.input`
  width: 100%;
  max-width: 400px;
  padding: 0.75rem;
  border-radius: 0.5rem;
  border: 1px solid #e9ecef;
  margin-bottom: 1.5rem;
`;

const Select = styled.select`
  width: 100%;
  max-width: 400px;
  padding: 0.75rem;
  border-radius: 0.5rem;
  border: 1px solid #e9ecef;
  margin-bottom: 1.5rem;
`;

const TextArea = styled.textarea`
  width: 100%;
  max-width: 400px;
  padding: 0.75rem;
  border-radius: 0.5rem;
  border: 1px solid #e9ecef;
  margin-bottom: 1.5rem;
  min-height: 80px;
`;

const Button = styled.button`
  background: #00b894;
  color: white;
  border: none;
  padding: 0.875rem 2rem;
  border-radius: 0.75rem;
  font-weight: 600;
  cursor: pointer;
  margin: 0 0.5rem;
  transition: background 0.2s;
  &:hover { background: #00997a; }
`;

function Step8() {
  const navigate = useNavigate();
  const { onboardingData, updateStep } = useOnboarding();
  const [price, setPrice] = useState(onboardingData.step8?.price || '');
  const [dates, setDates] = useState(onboardingData.step8?.dates || '');
  const [bookingType, setBookingType] = useState(onboardingData.step8?.bookingType || 'manual');
  const [cancellation, setCancellation] = useState(onboardingData.step8?.cancellation || '');
  const [error, setError] = useState('');

  const handleNext = () => {
    if (!price || !dates || !bookingType || !cancellation) {
      setError('Please fill all fields');
      return;
    }
    updateStep('step8', { price, dates, bookingType, cancellation });
    navigate('/step-9');
  };

  return (
    <Container>
      <Header>
        <span style={{ fontWeight: 600, color: '#212529' }}>AdventureHost</span>
        <Button onClick={handleNext}>Skip</Button>
      </Header>
      <MainContent>
        <h2 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '1rem' }}>Final Details & Booking Setup</h2>
        <p style={{ marginBottom: '2rem', color: '#495057' }}>
          Add price per person or group, available dates/timings, booking type, and cancellation policy.
        </p>
        <Input
          type="text"
          placeholder="Price per person or group (e.g. $100/person)"
          value={price}
          onChange={e => setPrice(e.target.value)}
        />
        <Input
          type="text"
          placeholder="Available dates/timings (e.g. 1-10 June, weekends only)"
          value={dates}
          onChange={e => setDates(e.target.value)}
        />
        <Select value={bookingType} onChange={e => setBookingType(e.target.value)}>
          <option value="manual">Manual Confirmation</option>
          <option value="instant">Instant Booking</option>
        </Select>
        <TextArea
          placeholder="Cancellation policy (e.g. Free cancellation up to 7 days before)"
          value={cancellation}
          onChange={e => setCancellation(e.target.value)}
        />
        {error && <div style={{ color: 'red', marginBottom: '1rem' }}>{error}</div>}
        <Button onClick={handleNext}>Continue</Button>
      </MainContent>
    </Container>
  );
}

export default Step8;