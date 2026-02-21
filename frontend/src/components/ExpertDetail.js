import React, { useState, useEffect } from 'react';
import { getExpertById } from '../services/api';
import { createSocket, joinExpertRoom, leaveExpertRoom, subscribeToSlotBooked } from '../services/socket';
import '../styles/ExpertDetail.css';

const ExpertDetail = ({ expertId, onBook, onBack }) => {
  const [expert, setExpert] = useState(null);
  const [bookedSlots, setBookedSlots] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [socket, setSocket] = useState(null);

  useEffect(() => {
    const fetchExpertDetail = async () => {
      setLoading(true);
      setError('');
      try {
        const response = await getExpertById(expertId);
        setExpert(response.data.data);
        setBookedSlots(response.data.bookedSlots);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to fetch expert details');
      } finally {
        setLoading(false);
      }
    };

    fetchExpertDetail();

    const sock = createSocket();
    setSocket(sock);
    joinExpertRoom(sock, expertId);

    subscribeToSlotBooked(sock, (data) => {
      if (data.expertId === expertId) {
        setBookedSlots((prev) => [...prev, {
          date: data.date,
          timeSlot: data.timeSlot,
          status: 'Confirmed'
        }]);
      }
    });

    return () => {
      leaveExpertRoom(sock, expertId);
      sock.disconnect();
    };
  }, [expertId]);

  const isSlotBooked = (date, timeSlot) => {
    return bookedSlots.some((slot) => slot.date === date && slot.timeSlot === timeSlot);
  };

  if (loading) return <p className="loading">Loading expert details...</p>;
  if (error) return <p className="error">{error}</p>;
  if (!expert) return <p className="error">Expert not found</p>;

  return (
    <div className="expert-detail">
      <button onClick={onBack} className="btn-back">← Back</button>

      <div className="expert-header">
        <h1>{expert.name}</h1>
        <p className="category">{expert.category}</p>
        <p className="rating">⭐ {expert.rating}/5 | {expert.experience} years experience</p>
        <p className="bio">{expert.bio}</p>
      </div>

      <div className="slots-section">
        <h2>Available Time Slots</h2>
        {expert.slots && expert.slots.length > 0 ? (
          <div className="slots-group">
            {expert.slots.map((slotGroup) => (
              <div key={slotGroup.date} className="slot-date-group">
                <h3>{slotGroup.date}</h3>
                <div className="slots-list">
                  {slotGroup.times.map((time) => (
                    <button
                      key={`${slotGroup.date}-${time}`}
                      onClick={() => onBook(expert._id, slotGroup.date, time)}
                      disabled={isSlotBooked(slotGroup.date, time)}
                      className={`slot-btn ${isSlotBooked(slotGroup.date, time) ? 'booked' : 'available'}`}
                    >
                      {time} {isSlotBooked(slotGroup.date, time) && '(Booked)'}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="no-slots">No time slots available</p>
        )}
      </div>
    </div>
  );
};

export default ExpertDetail;
