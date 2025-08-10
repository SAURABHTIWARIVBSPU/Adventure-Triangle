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

const Input = styled.input`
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
  resize: none;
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

function Step2() {
  const navigate = useNavigate();
  const { onboardingData, updateStep } = useOnboarding();
  const [title, setTitle] = useState(onboardingData.step2?.title || '');
  const [description, setDescription] = useState(onboardingData.step2?.description || '');
  const [error, setError] = useState('');

  const handleNext = () => {
    if (!title.trim()) {
      setError('Title is required');
      return;
    }
    if (description.length > 200) {
      setError('Description must be 200 characters or less');
      return;
    }
    updateStep('step2', { title, description });
    navigate('/step-3');
  };

  return (
    <Container>
      <Header>
        <span style={{ fontWeight: 600, color: '#212529' }}>AdventureHost</span>
        <Button onClick={handleNext}>Skip</Button>
      </Header>
      <Content>
        <h2 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '1rem' }}>Basic Adventure Info</h2>
        <p style={{ marginBottom: '2rem', color: '#495057' }}>
          Enter a catchy title and a short description (max 200 characters) to hook users quickly.
        </p>
        <Input
          type="text"
          placeholder="Adventure Title"
          value={title}
          onChange={e => setTitle(e.target.value)}
        />
        <TextArea
          placeholder="Short Description (max 200 characters)"
          value={description}
          onChange={e => setDescription(e.target.value)}
          maxLength={200}
          rows={4}
        />
        <div style={{ color: description.length > 200 ? 'red' : '#6c757d', marginBottom: '1rem' }}>
          {description.length}/200 characters
        </div>
        {error && <div style={{ color: 'red', marginBottom: '1rem' }}>{error}</div>}
        <Button onClick={handleNext}>Continue</Button>
      </Content>
    </Container>
  );
}

export default Step2;