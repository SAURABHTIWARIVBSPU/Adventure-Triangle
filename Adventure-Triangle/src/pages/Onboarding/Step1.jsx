import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { useOnboarding } from "../../context/OnboardingContext";

const Container = styled.div`
  min-height: 100vh;
  background: #f8f9fa;
  font-family: 'Inter', sans-serif;
  display: flex;
  flex-direction: column;
`;

const Header = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.5rem 2rem;
  background: white;
  box-shadow: 0 2px 8px rgba(0,0,0,0.05);
`;

const Content = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
`;

const MapContainer = styled.div`
  width: 100%;
  max-width: 500px;
  height: 300px;
  border-radius: 1rem;
  overflow: hidden;
  margin-bottom: 2rem;
  box-shadow: 0 4px 16px rgba(0,0,0,0.08);
`;

const Input = styled.input`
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

function Step1() {
  const navigate = useNavigate();
  const { onboardingData, updateStep } = useOnboarding();
  const [location, setLocation] = useState(onboardingData.step1?.location || '');
  const [search, setSearch] = useState('');

  const handleLocationAccess = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const coords = `${pos.coords.latitude},${pos.coords.longitude}`;
          setLocation(coords);
        },
        () => alert('Unable to access location')
      );
    } else {
      alert('Geolocation not supported');
    }
  };

  const handleSearch = () => {
    setLocation(search);
  };

  const handleNext = () => {
    updateStep('step1', { location });
    navigate('/step-2');
  };

  return (
    <Container>
      <Header>
        <span style={{ fontWeight: 600, color: '#212529' }}>AdventureHost</span>
        <Button onClick={handleNext}>Skip</Button>
      </Header>
      <Content>
        <h2 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '1rem' }}>Adventure Location</h2>
        <p style={{ marginBottom: '2rem', color: '#495057' }}>
          Allow location access or search for your adventure location. Pin it on the map!
        </p>
        <Button onClick={handleLocationAccess} style={{ marginBottom: '1rem' }}>Allow Location Access</Button>
        <Input
          type="text"
          placeholder="Search for a location (e.g. Manali, India)"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <Button onClick={handleSearch} style={{ marginBottom: '2rem' }}>Search</Button>
        <MapContainer>
          <iframe
            title="map"
            width="100%"
            height="100%"
            frameBorder="0"
            style={{ border: 0 }}
            src={`https://maps.google.com/maps?q=${encodeURIComponent(location || 'India')}&z=13&output=embed`}
            allowFullScreen
          />
        </MapContainer>
        <Button onClick={handleNext} disabled={!location}>Continue</Button>
      </Content>
    </Container>
  );
}

export default Step1;