import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { useOnboarding } from "../../context/OnboardingContext";

const Container = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: linear-gradient(135deg, #00b894, #007bff, #004799);
  background-size: 400% 400%;
  font-family: 'Inter', sans-serif;
`;

const Header = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.5rem 2rem;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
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

const AdventureCard = styled.div`
  background: rgba(255, 255, 255, 0.95);
  border: 2px solid #00b894;
  border-radius: 1.5rem;
  padding: 2rem;
  margin: 1rem 0;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  width: 100%;
  max-width: 500px;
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

const EditLink = styled.span`
  color: #007bff;
  cursor: pointer;
  text-decoration: underline;
  margin-left: 0.5rem;
`;

function Step9() {
  const navigate = useNavigate();
  const { onboardingData } = useOnboarding();
  const [published, setPublished] = useState(false);

  const handlePublish = () => {
    // Compose adventure object from onboardingData
    const newAdventure = {
      ...onboardingData,
      status: 'pending',
      id: Date.now(),
    };
    const existing = JSON.parse(localStorage.getItem('pendingAdventures') || '[]');
    localStorage.setItem('pendingAdventures', JSON.stringify([...existing, newAdventure]));
    setPublished(true);
  };

  React.useEffect(() => {
    if (published) {
      navigate('/dashboard');
    }
  }, [published, navigate]);

  return (
    <Container>
      <Header>
        <span style={{ fontWeight: 600, color: '#212529' }}>AdventureHost</span>
        <Button onClick={() => navigate(-1)}>Back</Button>
      </Header>
      <MainContent>
        <h2 style={{ color: '#fff', fontSize: '2rem', marginBottom: '1rem' }}>Preview & Launch</h2>
        <p style={{ color: '#fff', marginBottom: '2rem' }}>Review your Adventure Card. Make final edits or publish to go live!</p>
        <AdventureCard>
          <h3 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '0.5rem' }}>{onboardingData.step2?.title}</h3>
          <div style={{ color: '#00b894', marginBottom: '0.5rem' }}>{onboardingData.step1?.location}</div>
          <div style={{ marginBottom: '1rem' }}>{onboardingData.step2?.description}</div>
          <div style={{ marginBottom: '1rem' }}>
            <strong>Category:</strong> {onboardingData.step3?.category} {onboardingData.step3?.subType && `- ${onboardingData.step3?.subType}`}
            <EditLink onClick={() => navigate('/step-3')}>Edit</EditLink>
          </div>
          <div style={{ marginBottom: '1rem' }}>
            <strong>Unique:</strong> {onboardingData.step4?.unique}
            <EditLink onClick={() => navigate('/step-4')}>Edit</EditLink>
          </div>
          <div style={{ marginBottom: '1rem' }}>
            <strong>Role:</strong> {onboardingData.step4?.role}
            <EditLink onClick={() => navigate('/step-4')}>Edit</EditLink>
          </div>
          <div style={{ marginBottom: '1rem' }}>
            <strong>Duration:</strong> {onboardingData.step4?.duration}
            <EditLink onClick={() => navigate('/step-4')}>Edit</EditLink>
          </div>
          <div style={{ marginBottom: '1rem' }}>
            <strong>Group Size:</strong> {onboardingData.step4?.groupSize}
            <EditLink onClick={() => navigate('/step-4')}>Edit</EditLink>
          </div>
          <div style={{ marginBottom: '1rem' }}>
            <strong>Pricing:</strong> {onboardingData.step4?.pricing}
            <EditLink onClick={() => navigate('/step-4')}>Edit</EditLink>
          </div>
          <div style={{ marginBottom: '1rem' }}>
            <strong>Tags:</strong> {onboardingData.step6?.tags}
            <EditLink onClick={() => navigate('/step-6')}>Edit</EditLink>
          </div>
          <div style={{ marginBottom: '1rem' }}>
            <strong>Tone:</strong> {onboardingData.step6?.tone}
            <EditLink onClick={() => navigate('/step-6')}>Edit</EditLink>
          </div>
          <div style={{ marginBottom: '1rem' }}>
            <strong>Language:</strong> {onboardingData.step6?.language}
            <EditLink onClick={() => navigate('/step-6')}>Edit</EditLink>
          </div>
          <div style={{ marginBottom: '1rem' }}>
            <strong>Story:</strong> {onboardingData.step6?.story}
            <EditLink onClick={() => navigate('/step-6')}>Edit</EditLink>
          </div>
          <div style={{ marginBottom: '1rem' }}>
            <strong>Price:</strong> {onboardingData.step8?.price}
            <EditLink onClick={() => navigate('/step-8')}>Edit</EditLink>
          </div>
          <div style={{ marginBottom: '1rem' }}>
            <strong>Dates:</strong> {onboardingData.step8?.dates}
            <EditLink onClick={() => navigate('/step-8')}>Edit</EditLink>
          </div>
          <div style={{ marginBottom: '1rem' }}>
            <strong>Booking Type:</strong> {onboardingData.step8?.bookingType}
            <EditLink onClick={() => navigate('/step-8')}>Edit</EditLink>
          </div>
          <div style={{ marginBottom: '1rem' }}>
            <strong>Cancellation Policy:</strong> {onboardingData.step8?.cancellation}
            <EditLink onClick={() => navigate('/step-8')}>Edit</EditLink>
          </div>
        </AdventureCard>
        <Button onClick={handlePublish}>Publish & Go Live!</Button>
      </MainContent>
    </Container>
  );
}

export default Step9; 