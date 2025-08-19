import React, { useState, useMemo } from 'react';
import { certifications } from '../Data/certification-data';
import CertificationGrid from '../components/certifications/CertificationGrid';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import '../styles/components/CertificationGrid.css';

const CertificationsPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('rating-desc');

  // Get unique categories
  const categories = useMemo(() => {
    const cats = [...new Set(certifications.map(cert => cert.category))];
    return ['All', ...cats.sort()];
  }, []);

  // Filter and sort certifications
  const filteredAndSortedCertifications = useMemo(() => {
    let filtered = certifications.filter(cert => {
      const matchesSearch = !searchTerm || 
        cert.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        cert.category?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        cert.location?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        cert.provider?.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesCategory = selectedCategory === 'All' || cert.category === selectedCategory;
      
      return matchesSearch && matchesCategory;
    });

    // Sort the filtered results
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'rating-desc':
          return (b.rating || 0) - (a.rating || 0);
        case 'price-asc':
          return (a.price || 0) - (b.price || 0);
        case 'price-desc':
          return (b.price || 0) - (a.price || 0);
        case 'title-asc':
          return (a.title || '').localeCompare(b.title || '');
        default:
          return 0;
      }
    });

    return filtered;
  }, [searchTerm, selectedCategory, sortBy]);

  return (
    <div className="certifications-page">
      <Header />
      
      <div className="certification-grid-container">
        {/* Search and Filter Controls */}
        <div className="certification-controls">
          <div className="search-section">
            <input
              type="text"
              placeholder="Search certifications, locations, providers..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
              aria-label="Search certifications"
            />
          </div>
          
          <div className="filter-section">
            <div className="filter-group">
              <label htmlFor="category-select" className="filter-label">Category:</label>
              <select
                id="category-select"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="filter-select"
              >
                {categories.map(category => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>
            
            <div className="filter-group">
              <label htmlFor="sort-select" className="filter-label">Sort by:</label>
              <select
                id="sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="filter-select"
              >
                <option value="rating-desc">Rating (High to Low)</option>
                <option value="price-asc">Price (Low to High)</option>
                <option value="price-desc">Price (High to Low)</option>
                <option value="title-asc">Title (A to Z)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Results Info */}
        <div className="results-info">
          <p>{filteredAndSortedCertifications.length} certification{filteredAndSortedCertifications.length !== 1 ? 's' : ''} found</p>
        </div>

        {/* Certification Grid */}
        <CertificationGrid 
          certifications={filteredAndSortedCertifications}
          title="Adventure Certifications"
        />
      </div>
      
      <Footer />
    </div>
  );
};

export default CertificationsPage;