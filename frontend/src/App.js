import React, { useState } from 'react';
import ExpertListing from './components/ExpertListing';
import ExpertDetail from './components/ExpertDetail';
import BookingForm from './components/BookingForm';
import MyBookings from './components/MyBookings';
import './styles/Global.css';

const App = () => {
  const [currentScreen, setCurrentScreen] = useState('listing');
  const [selectedExpertId, setSelectedExpertId] = useState(null);
  const [bookingData, setBookingData] = useState(null);

  const handleSelectExpert = (expertId) => {
    setSelectedExpertId(expertId);
    setCurrentScreen('detail');
  };

  const handleBookSlot = (expertId, date, timeSlot) => {
    setBookingData({ expertId, date, timeSlot });
    setCurrentScreen('booking');
  };

  const handleBookingSuccess = () => {
    setBookingData(null);
    setCurrentScreen('listing');
    setSelectedExpertId(null);
  };

  const handleBack = () => {
    setCurrentScreen('listing');
    setSelectedExpertId(null);
  };

  const handleCancelBooking = () => {
    setBookingData(null);
    setCurrentScreen('detail');
  };

  return (
    <div className="app">
      <header className="cosmic-header">
        <div className="header-content">
          <h1 className="logo">✨ Astral Experts</h1>
          <nav className="nav-buttons">
            <button
              onClick={() => setCurrentScreen('listing')}
              className={`nav-btn ${currentScreen === 'listing' ? 'active' : ''}`}
            >
              🏠 Experts
            </button>
            <button
              onClick={() => setCurrentScreen('mybookings')}
              className={`nav-btn ${currentScreen === 'mybookings' ? 'active' : ''}`}
            >
              📋 My Bookings
            </button>
          </nav>
        </div>
      </header>

      {currentScreen === 'listing' && (
        <ExpertListing onSelectExpert={handleSelectExpert} />
      )}

      {currentScreen === 'detail' && selectedExpertId && (
        <ExpertDetail
          expertId={selectedExpertId}
          onBook={handleBookSlot}
          onBack={handleBack}
        />
      )}

      {currentScreen === 'booking' && bookingData && (
        <BookingForm
          expertId={bookingData.expertId}
          date={bookingData.date}
          timeSlot={bookingData.timeSlot}
          onSuccess={handleBookingSuccess}
          onCancel={handleCancelBooking}
        />
      )}

      {currentScreen === 'mybookings' && (
        <MyBookings />
      )}
    </div>
  );
};

export default App;
