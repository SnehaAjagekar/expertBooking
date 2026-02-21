const express = require('express');
const {
  createBooking,
  updateBookingStatus,
  listBookings
} = require('../controllers/bookingsController');

const router = express.Router();

router.post('/', createBooking);
router.patch('/:id/status', updateBookingStatus);
router.get('/', listBookings);

module.exports = router;
