import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { useOnboarding } from "../../context/OnboardingContext";
// ...existing code...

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

const CategoryGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: 1.5rem;
  width: 100%;
  margin-bottom: 2rem;
`;

const CategoryButton = styled.button`
  padding: 1.25rem;
  border-radius: 1.5rem;
  border: 2px solid ${props => props.selected ? '#00b894' : '#e2e8f0'};
  background: ${props => props.selected ? '#f0fdfa' : 'white'};
  color: ${props => props.selected ? '#00b894' : '#475569'};
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(0,184,148,0.1);
  }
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

const categories = [
  'Trekking', 'Diving', 'Camping', 'Hiking', 'Rafting', 'Bungee Jumping',
  'Paragliding', 'Rock Climbing', 'Scuba Diving', 'Surfing', 'Kayaking',
  'Skydiving', 'Mountain Biking', 'Zip Lining', 'Caving', 'Horse Riding',
  'Snowboarding', 'Skiing', 'Safari', 'Hot Air Balloon', 'Fishing'
];

function Step3() {
  const navigate = useNavigate();
  const { onboardingData, updateStep } = useOnboarding();
  const [category, setCategory] = useState(onboardingData.step3?.category || '');
  const [subType, setSubType] = useState(onboardingData.step3?.subType || '');
  const [error, setError] = useState('');

  const handleNext = () => {
    if (!category) {
      setError('Please select a category');
      return;
    }
    updateStep('step3', { category, subType });
    navigate('/step-4');
  };

  return (
    <Container>
      <Header>
        <span style={{ fontWeight: 600, color: '#212529' }}>AdventureHost</span>
        <Button onClick={handleNext}>Skip</Button>
      </Header>
      <MainContent>
        <h2 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '1rem' }}>Adventure Category & Type</h2>
        <p style={{ marginBottom: '2rem', color: '#495057' }}>
          Select your adventure category and define a sub-type if applicable.
        </p>
        <CategoryGrid>
          {categories.map((cat) => (
            <CategoryButton
              key={cat}
              selected={category === cat}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </CategoryButton>
          ))}
        </CategoryGrid>
        <Input
          type="text"
          placeholder="Sub-type (e.g. Snow Trek, Deep Sea Dive)"
          value={subType}
          onChange={e => setSubType(e.target.value)}
        />
        {error && <div style={{ color: 'red', marginBottom: '1rem' }}>{error}</div>}
        <Button onClick={handleNext}>Continue</Button>
      </MainContent>
    </Container>
  );
}

export default Step3;