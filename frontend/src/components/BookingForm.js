import React, { useState } from 'react';
import { createBooking } from '../services/api';
import '../styles/BookingForm.css';

const BookingForm = ({ expertId, date, timeSlot, expertName, onSuccess, onCancel }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    notes: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validateForm = () => {
    if (!formData.name.trim()) return 'Name is required';
    if (!formData.email.trim()) return 'Email is required';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) return 'Invalid email format';
    if (!formData.phone.trim()) return 'Phone is required';
    if (!/^\d{10}$/.test(formData.phone.replace(/\D/g, ''))) return 'Phone must be 10 digits';
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      return;
    }

    setLoading(true);
    setError('');
    try {
      const bookingPayload = {
        expertId,
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        date,
        timeSlot,
        notes: formData.notes
      };

      await createBooking(bookingPayload);
      setSuccess(true);
      setTimeout(() => {
        onSuccess();
      }, 2000);
    } catch (err) {
      setError(err.response?.data?.message || 'Booking failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="booking-success">
        <h2>✓ Booking Confirmed!</h2>
        <p>Your booking with {expertName} on {date} at {timeSlot} has been confirmed.</p>
        <p>Check "My Bookings" to view your session.</p>
      </div>
    );
  }

  return (
    <div className="booking-form">
      <h2>Book Session with {expertName}</h2>
      <p className="slot-info">
        📅 {date} | ⏰ {timeSlot}
      </p>

      {error && <p className="error">{error}</p>}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Name *</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter your name"
            disabled={loading}
          />
        </div>

        <div className="form-group">
          <label>Email *</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email"
            disabled={loading}
          />
        </div>

        <div className="form-group">
          <label>Phone *</label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Enter your phone number"
            disabled={loading}
          />
        </div>

        <div className="form-group">
          <label>Notes</label>
          <textarea
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            placeholder="Any notes for the expert?"
            rows="4"
            disabled={loading}
          />
        </div>

        <div className="form-actions">
          <button type="submit" disabled={loading} className="btn-submit">
            {loading ? 'Booking...' : 'Confirm Booking'}
          </button>
          <button type="button" onClick={onCancel} disabled={loading} className="btn-cancel">
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default BookingForm;
