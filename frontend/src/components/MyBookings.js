import React, { useState, useEffect } from 'react';
import { getMyBookings } from '../services/api';
import '../styles/MyBookings.css';

const MyBookings = () => {
  const [email, setEmail] = useState('');
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [searched, setSearched] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!email.trim()) {
      setError('Please enter your email');
      return;
    }

    setLoading(true);
    setError('');
    setSearched(true);
    try {
      const response = await getMyBookings(email);
      setBookings(response.data.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch bookings');
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Confirmed':
        return '#4caf50';
      case 'Completed':
        return '#2196f3';
      case 'Pending':
        return '#ff9800';
      default:
        return '#999';
    }
  };

  return (
    <div className="my-bookings">
      <h1>My Bookings</h1>

      <form onSubmit={handleSearch} className="email-form">
        <input
          type="email"
          placeholder="Enter your email to view bookings"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="email-input"
        />
        <button type="submit" disabled={loading} className="btn-search">
          {loading ? 'Searching...' : 'View My Bookings'}
        </button>
      </form>

      {error && <p className="error">{error}</p>}

      {searched && (
        <>
          {loading && <p className="loading">Loading bookings...</p>}

          {!loading && bookings.length === 0 && (
            <p className="no-bookings">No bookings found for this email</p>
          )}

          {!loading && bookings.length > 0 && (
            <div className="bookings-list">
              {bookings.map((booking) => (
                <div key={booking._id} className="booking-card">
                  <div className="booking-header">
                    <h3>{booking.expert.name}</h3>
                    <span
                      className="status-badge"
                      style={{ backgroundColor: getStatusColor(booking.status) }}
                    >
                      {booking.status}
                    </span>
                  </div>
                  <p><strong>Category:</strong> {booking.expert.category}</p>
                  <p><strong>Date:</strong> {booking.date}</p>
                  <p><strong>Time:</strong> {booking.timeSlot}</p>
                  {booking.notes && <p><strong>Notes:</strong> {booking.notes}</p>}
                  <p className="booking-id">ID: {booking._id}</p>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default MyBookings;
