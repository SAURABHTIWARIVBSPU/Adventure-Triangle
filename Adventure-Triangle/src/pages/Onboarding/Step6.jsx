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

const TextArea = styled.textarea`
  width: 100%;
  max-width: 600px;
  padding: 1rem;
  border-radius: 0.5rem;
  border: 1px solid #e9ecef;
  margin-bottom: 1.5rem;
  min-height: 180px;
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

const tones = [
  'Fun', 'Thrilling', 'Family-friendly', 'Luxury', 'Relaxed', 'Adventurous'
];

function Step6() {
  const navigate = useNavigate();
  const { onboardingData, updateStep } = useOnboarding();
  const [tags, setTags] = useState(onboardingData.step6?.tags || '');
  const [tone, setTone] = useState(onboardingData.step6?.tone || '');
  const [language, setLanguage] = useState(onboardingData.step6?.language || '');
  const [story, setStory] = useState(onboardingData.step6?.story || '');
  const [error, setError] = useState('');

  const handleNext = () => {
    if (!tags || !tone || !language || !story) {
      setError('Please fill all fields');
      return;
    }
    updateStep('step6', { tags, tone, language, story });
    navigate('/step-7');
  };

  return (
    <Container>
      <Header>
        <span style={{ fontWeight: 600, color: '#212529' }}>AdventureHost</span>
        <Button onClick={handleNext}>Skip</Button>
      </Header>
      <MainContent>
        <h2 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '1rem' }}>Adventure Identity & Story</h2>
        <p style={{ marginBottom: '2rem', color: '#495057' }}>
          Set tags/keywords, choose a tone, add language support, and tell your adventure story.
        </p>
        <Input
          type="text"
          placeholder="Tags/Keywords (comma separated)"
          value={tags}
          onChange={e => setTags(e.target.value)}
        />
        <Select value={tone} onChange={e => setTone(e.target.value)}>
          <option value="">Select a tone</option>
          {tones.map(t => <option key={t} value={t}>{t}</option>)}
        </Select>
        <Input
          type="text"
          placeholder="Language(s) supported (e.g. English, Hindi)"
          value={language}
          onChange={e => setLanguage(e.target.value)}
        />
        <TextArea
          placeholder="Tell your adventure story: why you started, what makes it memorable, etc."
          value={story}
          onChange={e => setStory(e.target.value)}
          rows={8}
        />
        {error && <div style={{ color: 'red', marginBottom: '1rem' }}>{error}</div>}
        <Button onClick={handleNext}>Continue</Button>
      </MainContent>
    </Container>
  );
}

export default Step6;