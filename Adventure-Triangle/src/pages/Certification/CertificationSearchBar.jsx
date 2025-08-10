import React from 'react';
import { useCertification } from '../../context/CertificationContext';

export default function CertificationSearchBar() {
  const { searchTerm, setSearchTerm, activeCategory, setActiveCategory } = useCertification();

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: '1fr 180px',
        gap: '0.75rem',
        alignItems: 'center',
      }}
    >
      <input
        type="text"
        placeholder="Search certifications…"
        value={searchTerm}
        onChange={e => setSearchTerm(e.target.value)}
        style={{
          padding: '12px 14px',
          borderRadius: 9999,
          border: '1px solid rgba(255,255,255,.18)',
          background: 'rgba(255,255,255,.12)',
          color: 'white',
          outline: 'none',
        }}
      />
      <select
        value={activeCategory}
        onChange={e => setActiveCategory(e.target.value)}
        style={{
          padding: '12px 14px',
          borderRadius: 9999,
          border: '1px solid rgba(255,255,255,.18)',
          background: 'rgba(255,255,255,.12)',
          color: 'white',
          outline: 'none',
        }}
      >
        <option value="All">All Categories</option>
        <option value="Air">Air</option>
        <option value="Water">Water</option>
        <option value="Land">Land</option>
      </select>
    </div>
  );
}
