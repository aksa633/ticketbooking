const express = require('express');
const path = require('path');
const app = express();

// Middleware
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// View Engine Setup
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Routes
const eventRoutes = require('./routes/events');
const bookingRoutes = require('./routes/bookings');

// Home Page Route
app.get('/', (req, res) => {
  const { getAllEvents } = require('./controllers/eventController');
  getAllEvents(req, res);
});

// Use Routes
app.use('/events', eventRoutes);
app.use('/bookings', bookingRoutes);

// 404 Page
app.use((req, res) => {
  res.status(404).render('404', { title: 'Page Not Found' });
});

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
