import React from 'react';
import { useCertification } from '../../context/CertificationContext';

export default function CertificationSearchBar() {
  const { searchTerm, setSearchTerm, activeCategory, setActiveCategory } = useCertification();

  return (
    <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
      <input
        type="text"
        placeholder="Search certifications..."
        value={searchTerm}
        onChange={e => setSearchTerm(e.target.value)}
        style={{ padding: '0.5rem', flex: 1 }}
      />
      <select
        value={activeCategory}
        onChange={e => setActiveCategory(e.target.value)}
        style={{ padding: '0.5rem' }}
      >
        <option value="All">All Categories</option>
        <option value="Air">Air</option>
        <option value="Water">Water</option>
        <option value="Land">Land</option>
      </select>
    </div>
  );
} 