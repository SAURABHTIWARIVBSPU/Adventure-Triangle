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
  padding: 2rem 4rem;
  background: white;
  box-shadow: 0 2px 15px rgba(0,0,0,0.05);

  @media (max-width: 768px) {
    padding: 1.5rem;
  }
`;

const MainContent = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 4rem 2rem;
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

function Step4() {
  const navigate = useNavigate();
  const { onboardingData, updateStep } = useOnboarding();
  const [unique, setUnique] = useState(onboardingData.step4?.unique || '');
  const [role, setRole] = useState(onboardingData.step4?.role || '');
  const [duration, setDuration] = useState(onboardingData.step4?.duration || '');
  const [groupSize, setGroupSize] = useState(onboardingData.step4?.groupSize || '');
  const [pricing, setPricing] = useState(onboardingData.step4?.pricing || '');
  const [error, setError] = useState('');

  const handleNext = () => {
    if (!unique || !role || !duration || !groupSize || !pricing) {
      setError('Please fill all fields');
      return;
    }
    updateStep('step4', { unique, role, duration, groupSize, pricing });
    navigate('/step-5');
  };

  return (
    <Container>
      <Header>
        <span style={{ fontWeight: 600, color: '#212529' }}>AdventureHost</span>
        <Button onClick={handleNext}>Skip</Button>
      </Header>
      <MainContent>
        <h2 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '1rem' }}>Describe Your Adventure & Business</h2>
        <p style={{ marginBottom: '2rem', color: '#495057' }}>
          What makes your adventure unique? What’s your role? (Guide, Organizer, Company) <br />
          Adventure duration, group size, pricing range
        </p>
        <Input
          type="text"
          placeholder="What makes your adventure unique?"
          value={unique}
          onChange={e => setUnique(e.target.value)}
        />
        <Select value={role} onChange={e => setRole(e.target.value)}>
          <option value="">Select your role</option>
          <option value="Guide">Guide</option>
          <option value="Organizer">Organizer</option>
          <option value="Company">Company</option>
        </Select>
        <Input
          type="text"
          placeholder="Adventure duration (e.g. 3 days, 5 hours)"
          value={duration}
          onChange={e => setDuration(e.target.value)}
        />
        <Input
          type="number"
          placeholder="Group size (e.g. 10)"
          value={groupSize}
          onChange={e => setGroupSize(e.target.value)}
        />
        <Input
          type="text"
          placeholder="Pricing range (e.g. $100-$500)"
          value={pricing}
          onChange={e => setPricing(e.target.value)}
        />
        {error && <div style={{ color: 'red', marginBottom: '1rem' }}>{error}</div>}
        <Button onClick={handleNext}>Continue</Button>
      </MainContent>
    </Container>
  );
}

export default Step4;