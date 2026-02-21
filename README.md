# ✨ Astral Experts - Real-Time Expert Session Booking System

A premium Dark Astrology Cosmic themed platform for booking sessions with astrology experts. Built with **React**, **Node.js**, **Express**, **MongoDB**, and **Socket.io** for real-time updates.

## 🌟 Features

### Backend
- ✅ Node.js + Express.js API server
- ✅ MongoDB Atlas cloud database
- ✅ Mongoose ODM with schema validation
- ✅ Socket.io for real-time slot updates
- ✅ Unique index constraint to prevent double-booking
- ✅ Email & phone validation
- ✅ Error handling middleware
- ✅ CORS enabled for frontend communication

### Frontend
- ✅ React with modern hooks (useState, useEffect)
- ✅ Dark Astrology Cosmic theme with glassmorphism
- ✅ Expert listing with search & filter by category
- ✅ Pagination (10 experts per page)
- ✅ Expert detail view with available time slots
- ✅ Real-time slot updates via Socket.io
- ✅ Booking form with validation
- ✅ View past bookings by email
- ✅ Status badges (Pending, Confirmed, Completed, Cancelled)
- ✅ Sticky cosmic header with navigation
- ✅ Premium UI with animations and hover effects

## 🎨 Design Highlights

**Color Scheme:**
- Background: Deep space gradient (#0F172A → #1E1B4B → #312E81)
- Primary: Purple (#7C3AED) with gradient effects
- Accent: Gold (#D4AF37) for CTAs
- Status Colors: Green (#10B981), Yellow (#EAB308), Cyan (#06B6D4), Red (#EF4444)

**Typography:**
- Primary Text: #F8FAFC (Off-white)
- Secondary Text: #CBD5E1 (Slate)
- Gold Accents: #D4AF37 (Text shadows & glows)

## 🚀 Getting Started

### Prerequisites
- Node.js v16+
- MongoDB Atlas account
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/SnehaAj/expert-booking.git
cd expert-booking
```

2. **Backend Setup**
```bash
cd backend
npm install
```

Create `.env` file:
```
PORT=5000
MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/expert-booking
NODE_ENV=development
CORS_ORIGIN=http://localhost:3000
```

Start backend:
```bash
npm run dev
```

3. **Frontend Setup**
```bash
cd frontend
npm install
```

Start frontend:
```bash
npm start
```

The app will open at `http://localhost:3000`

## 📚 API Endpoints

### Experts
- `GET /api/experts` - List all experts with pagination, search, filter
- `GET /api/experts/:id` - Get expert details with booked slots

### Bookings
- `POST /api/bookings` - Create new booking
- `PATCH /api/bookings/:id/status` - Update booking status
- `GET /api/bookings` - Get bookings by email

## 🔮 10 Expert Categories

1. 🎴 Birth Chart Reading
2. 🔮 Horoscope Consulting
3. ♈ Zodiac Guidance
4. 🃏 Tarot Reading
5. 🔢 Numerology
6. 🪐 Vedic Astrology
7. 🌙 Western Astrology
8. 💫 Astrological Counseling
9. ⭐ Planetary Predictions
10. 🧘 Chakra Alignment

## 👥 Sample Experts

- **Priya Sharma** - Birth Chart Reading (12 yrs, 4.9⭐)
- **Rajesh Pandey** - Vedic Astrology (15 yrs, 4.8⭐)
- **Ananya Gupta** - Tarot Reading (8 yrs, 4.7⭐)
- **Vikram Singh** - Zodiac Guidance (10 yrs, 4.8⭐)
- **Deepika Malhotra** - Numerology (11 yrs, 4.6⭐)
- **Arjun Kapoor** - Horoscope Consulting (9 yrs, 4.7⭐)
- **Neha Verma** - Western Astrology (13 yrs, 4.9⭐)
- **Pooja Singh** - Chakra Alignment (7 yrs, 4.5⭐)
- **Sanjay Tripathi** - Planetary Predictions (14 yrs, 4.8⭐)
- **Meera Joshi** - Astrological Counseling (11 yrs, 4.7⭐)

## 🛡️ Double-Booking Prevention

Uses MongoDB unique compound index on `(expert, date, timeSlot)` to prevent simultaneous bookings:

```javascript
bookingSchema.index({ expert: 1, date: 1, timeSlot: 1 }, { unique: true });
```

## 🔌 Real-Time Features

Socket.io integration for instant slot updates:
- Users join expert-specific rooms
- When booking confirmed, slot disabled across all connected clients
- No page refresh needed

## 📁 Project Structure

```
expert-booking/
├── backend/
│   ├── models/
│   │   ├── Expert.js
│   │   └── Booking.js
│   ├── controllers/
│   │   ├── expertsController.js
│   │   └── bookingsController.js
│   ├── routes/
│   │   ├── expertsRoutes.js
│   │   └── bookingsRoutes.js
│   ├── middlewares/
│   │   └── errorHandler.js
│   ├── config/
│   │   └── db.js
│   ├── server.js
│   ├── .env
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ExpertListing.js
│   │   │   ├── ExpertDetail.js
│   │   │   ├── BookingForm.js
│   │   │   └── MyBookings.js
│   │   ├── services/
│   │   │   ├── api.js
│   │   │   └── socket.js
│   │   ├── styles/
│   │   │   ├── Global.css
│   │   │   ├── ExpertListing.css
│   │   │   ├── ExpertDetail.css
│   │   │   ├── BookingForm.css
│   │   │   └── MyBookings.css
│   │   ├── App.js
│   │   └── index.js
│   ├── package.json
│   └── .gitignore
│
├── .gitignore
└── README.md
```

## 🔗 Technologies Used

**Backend:**
- Node.js
- Express.js
- MongoDB
- Mongoose
- Socket.io
- Validator.js
- bcryptjs

**Frontend:**
- React
- Axios
- Socket.io-client
- CSS3 (Glassmorphism, Gradients, Animations)

## 📝 Form Validation

- Email validation using regex
- Phone number (10 digits)
- Required fields (name, email, phone)
- Unique booking constraint at database level

## 🎯 Next Steps / Future Enhancements

- [ ] User authentication (JWT)
- [ ] Payment integration (Stripe/Razorpay)
- [ ] Email notifications
- [ ] SMS confirmations
- [ ] Review & rating system
- [ ] Admin dashboard
- [ ] Video call integration
- [ ] Refund management
- [ ] Deployment to Vercel/Heroku

## 📄 License

MIT License - Feel free to use this project for personal or commercial purposes.

## 👨‍💻 Author

**Sneha Aj**
- GitHub: [@SnehaAj](https://github.com/SnehaAj)

## 📞 Support

For issues, questions, or suggestions, please open an issue on GitHub.

---

**Made with ✨ cosmic energy** | Deadline: February 22, 2026 | Status: ✅ Complete
