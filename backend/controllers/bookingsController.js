const mongoose = require('mongoose');
const validator = require('validator');
const Booking = require('../models/Booking');
const Expert = require('../models/Expert');

const createBooking = async (req, res, next) => {
  try {
    const { expertId, name, email, phone, date, timeSlot, notes } = req.body;

    if (!expertId || !name || !email || !phone || !date || !timeSlot) {
      return res.status(400).json({ message: 'All required fields must be provided' });
    }

    if (!validator.isEmail(email)) {
      return res.status(400).json({ message: 'Invalid email address' });
    }

    if (!mongoose.Types.ObjectId.isValid(expertId)) {
      return res.status(400).json({ message: 'Invalid expertId' });
    }

    const expert = await Expert.findById(expertId);
    if (!expert) {
      return res.status(404).json({ message: 'Expert not found' });
    }

    const booking = await Booking.create({
      expert: expertId,
      name: name.trim(),
      email: email.trim().toLowerCase(),
      phone: phone.trim(),
      date,
      timeSlot,
      notes: notes ? notes.trim() : ''
    });

    const io = req.app.get('io');
    if (io) {
      io.to(`expert:${expertId}`).emit('slotBooked', {
        expertId,
        date,
        timeSlot
      });
    }

    res.status(201).json({ message: 'Booking created', data: booking });
  } catch (err) {
    if (err && err.code === 11000) {
      return res.status(409).json({ message: 'Slot already booked' });
    }
    next(err);
  }
};

const updateBookingStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    const allowed = ['Pending', 'Confirmed', 'Completed'];

    if (!allowed.includes(status)) {
      return res.status(400).json({ message: 'Invalid status value' });
    }

    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: 'Invalid booking id' });
    }

    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    res.json({ message: 'Status updated', data: booking });
  } catch (err) {
    next(err);
  }
};

const listBookings = async (req, res, next) => {
  try {
    const { email } = req.query;
    if (!email || !validator.isEmail(email)) {
      return res.status(400).json({ message: 'Valid email is required' });
    }

    const bookings = await Booking.find({ email: email.toLowerCase() })
      .populate('expert', 'name category')
      .sort({ createdAt: -1 });

    res.json({ data: bookings });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  createBooking,
  updateBookingStatus,
  listBookings
};
