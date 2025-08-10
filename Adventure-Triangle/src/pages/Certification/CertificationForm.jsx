import React, { useState } from 'react';
import '../../styles/components/CertificationForm.css'; // Adjust the import path as necessary
import { useUser, SignIn, SignedIn, SignedOut } from '@clerk/clerk-react';
import { useNavigate } from 'react-router-dom';

export default function CertificationForm({ certification, onSuccess }) {
  const { user, isSignedIn } = useUser();
  const [form, setForm] = useState({ name: user?.fullName || '', email: user?.primaryEmailAddress?.emailAddress || '', message: '' });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Prepare registration data, but do NOT save yet
    const registration = {
      ...form,
      userId: user?.id,
      certificationId: certification.id,
      certificationTitle: certification.title,
      date: new Date().toISOString(),
    };
    // Redirect to payment page with registration and certification info
    navigate('/certification-payment', { state: { registration, certification } });
  };

  return (
    <div className="certification-form-container">
      <h2 className="certification-form-title">Register for {certification.title}</h2>
      <SignedOut>
        <div style={{ margin: '2rem 0' }}>
          <SignIn />
        </div>
      </SignedOut>
      <SignedIn>
        <form className="certification-form" onSubmit={handleSubmit}>
          <label>
            Name:
            <input name="name" value={form.name} onChange={handleChange} required />
          </label>
          <label>
            Email:
            <input name="email" type="email" value={form.email} onChange={handleChange} required />
          </label>
          <label>
            Message:
            <textarea name="message" value={form.message} onChange={handleChange} />
          </label>
          <button type="submit" className="certification-form-btn">
            Submit
          </button>
        </form>
      </SignedIn>
    </div>
  );
} 