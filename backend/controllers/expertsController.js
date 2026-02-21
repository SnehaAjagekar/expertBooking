const mongoose = require('mongoose');
const Expert = require('../models/Expert');
const Booking = require('../models/Booking');

const listExperts = async (req, res, next) => {
  try {
    const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
    const limit = Math.max(parseInt(req.query.limit, 10) || 10, 1);
    const skip = (page - 1) * limit;

    const filter = {};
    if (req.query.category) {
      filter.category = req.query.category;
    }
    if (req.query.search) {
      filter.name = { $regex: req.query.search, $options: 'i' };
    }

    const [total, experts] = await Promise.all([
      Expert.countDocuments(filter),
      Expert.find(filter).skip(skip).limit(limit).sort({ createdAt: -1 })
    ]);

    res.json({
      data: experts,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit)
      }
    });
  } catch (err) {
    next(err);
  }
};

const getExpert = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: 'Invalid expert id' });
    }

    const expert = await Expert.findById(req.params.id);
    if (!expert) {
      return res.status(404).json({ message: 'Expert not found' });
    }

    const bookings = await Booking.find({ expert: expert._id })
      .select('date timeSlot status')
      .lean();

    res.json({
      data: expert,
      bookedSlots: bookings
    });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  listExperts,
  getExpert
};
