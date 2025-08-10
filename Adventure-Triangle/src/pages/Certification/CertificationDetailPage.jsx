import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { certifications } from '../../Data/certification-data';
import CertificationDetail from '../Certification/CertificationDetail';
import CertificationForm from '../Certification/CertificationForm';
import Header from '../../components/layout/Header'; // Adjust the import path as necessary
import Footer from '../../components/layout/Footer'; // Adjust the import path as necessary
import { useUser, SignInButton } from '@clerk/clerk-react';

export default function CertificationDetailPage() {
  const { id } = useParams();
  const certification = certifications.find(c => c.id === Number(id));
  const [showForm, setShowForm] = useState(false);
  const { isSignedIn, user } = useUser();

  const handleRegister = () => {
    if (!isSignedIn) {
      // Show Clerk SignIn modal
      document.querySelector('#clerk-signin-btn')?.click();
      return;
    }
    setShowForm(true);
  };

  const handleSuccess = () => {
    setShowForm(false);
    // Optionally, show a toast or redirect
  };

  return (
    <>
      <div style={{ padding: '2rem', display: 'flex', flexDirection: 'row', gap: '2rem', alignItems: 'flex-start' }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <Header />
          <SignInButton mode="modal">
            <button id="clerk-signin-btn" style={{ display: 'none' }} />
          </SignInButton>
          {!showForm ? (
            <CertificationDetail certification={certification} onRegister={handleRegister} />
          ) : (
            <CertificationForm certification={certification} onSuccess={handleSuccess} />
          )}
        </div>
        {isSignedIn && user && (
          <div style={{
            width: 280,
            background: 'linear-gradient(135deg, #e3f0ff 0%, #f5f7fa 100%)',
            borderRadius: 14,
            padding: '2rem 1.2rem 1.5rem 1.2rem',
            boxShadow: '0 6px 24px rgba(25, 118, 210, 0.13)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            marginTop: 24,
            border: '2.5px solid #1976d2',
            minHeight: 260
          }}>
            <div style={{ fontWeight: 700, color: '#1976d2', fontSize: '1.18rem', marginBottom: 18, letterSpacing: 0.5 }}>Your Profile</div>
            <img src={user.imageUrl} alt="Profile" style={{ width: 84, height: 84, borderRadius: '50%', objectFit: 'cover', border: '3px solid #1976d2', marginBottom: 16, boxShadow: '0 2px 12px rgba(25, 118, 210, 0.13)' }} />
            <div style={{ fontWeight: 600, color: '#1a237e', fontSize: '1.13rem', textAlign: 'center', marginBottom: 4 }}>{user.fullName || 'User'}</div>
            <div style={{ color: '#555', fontSize: '1.01rem', textAlign: 'center', marginTop: 2 }}>{user.primaryEmailAddress?.emailAddress}</div>
          </div>
        )}
      </div>
      <Footer />
    </>
  );
} 