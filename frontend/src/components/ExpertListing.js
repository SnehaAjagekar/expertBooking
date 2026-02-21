import React, { useState, useEffect } from 'react';
import { getExperts } from '../services/api';
import '../styles/ExpertListing.css';

const ExpertListing = ({ onSelectExpert }) => {
  const [experts, setExperts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');

  const fetchExperts = async (pageNum = 1, searchTerm = '', categoryFilter = '') => {
    setLoading(true);
    setError('');
    try {
      const response = await getExperts(pageNum, 10, categoryFilter, searchTerm);
      setExperts(response.data.data);
      setTotalPages(response.data.pagination.totalPages);
      setPage(pageNum);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch experts');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchExperts(1, search, category);
  }, []);

  const handleSearch = (e) => {
    const value = e.target.value;
    setSearch(value);
    fetchExperts(1, value, category);
  };

  const handleCategoryChange = (e) => {
    const value = e.target.value;
    setCategory(value);
    fetchExperts(1, search, value);
  };

  const handleNextPage = () => {
    if (page < totalPages) {
      fetchExperts(page + 1, search, category);
    }
  };

  const handlePrevPage = () => {
    if (page > 1) {
      fetchExperts(page - 1, search, category);
    }
  };

  return (
    <div className="expert-listing">
      <h1>Expert Session Booking</h1>

      <div className="filters">
        <input
          type="text"
          placeholder="Search experts..."
          value={search}
          onChange={handleSearch}
          className="search-input"
        />
        <select value={category} onChange={handleCategoryChange} className="category-select">
          <option value="">All Categories</option>
          <option value="Birth Chart Reading">Birth Chart Reading</option>
          <option value="Horoscope Consulting">Horoscope Consulting</option>
          <option value="Zodiac Guidance">Zodiac Guidance</option>
          <option value="Tarot Reading">Tarot Reading</option>
          <option value="Numerology">Numerology</option>
          <option value="Vedic Astrology">Vedic Astrology</option>
          <option value="Western Astrology">Western Astrology</option>
          <option value="Astrological Counseling">Astrological Counseling</option>
          <option value="Planetary Predictions">Planetary Predictions</option>
          <option value="Chakra Alignment">Chakra Alignment</option>
        </select>
      </div>

      {loading && <p className="loading">Loading experts...</p>}
      {error && <p className="error">{error}</p>}

      <div className="experts-grid">
        {experts.map((expert) => (
          <div key={expert._id} className="expert-card">
            <h3>{expert.name}</h3>
            <p><strong>Category:</strong> {expert.category}</p>
            <p><strong>Experience:</strong> {expert.experience} years</p>
            <p><strong>Rating:</strong> ⭐ {expert.rating}/5</p>
            <p className="bio">{expert.bio}</p>
            <button
              onClick={() => onSelectExpert(expert._id)}
              className="btn-details"
            >
              View Details & Book
            </button>
          </div>
        ))}
      </div>

      {experts.length === 0 && !loading && (
        <p className="no-results">No experts found</p>
      )}

      <div className="pagination">
        <button
          onClick={handlePrevPage}
          disabled={page === 1}
          className="btn-pagination"
        >
          Previous
        </button>
        <span>Page {page} of {totalPages}</span>
        <button
          onClick={handleNextPage}
          disabled={page === totalPages}
          className="btn-pagination"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default ExpertListing;
