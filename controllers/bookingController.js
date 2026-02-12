const fs = require('fs');
const path = require('path');

const bookingsFilePath = path.join(__dirname, '../data/bookings.json');
const eventsFilePath = path.join(__dirname, '../data/events.json');

// Get booking page
const getBookingPage = (req, res) => {
  try {
    const { eventId, seats } = req.query;
    const eventsData = fs.readFileSync(eventsFilePath, 'utf8');
    const events = JSON.parse(eventsData);
    const event = events.find(e => e.id === parseInt(eventId));

    if (!event) {
      return res.status(404).render('404', { title: 'Event Not Found' });
    }

    const selectedSeats = seats ? seats.split(',').map(s => parseInt(s)) : [];
    const totalCost = selectedSeats.length * event.price;

    res.render('booking', {
      title: 'Complete Your Booking',
      event,
      selectedSeats,
      numberOfTickets: selectedSeats.length,
      totalCost
    });
  } catch (error) {
    console.error('Error loading booking page:', error);
    res.status(500).render('error', { title: 'Error', message: 'Failed to load booking page' });
  }
};

// Create booking
const createBooking = (req, res) => {
  try {
    const { eventId, name, email, numberOfTickets, selectedSeats } = req.body;

    const eventsData = fs.readFileSync(eventsFilePath, 'utf8');
    const events = JSON.parse(eventsData);
    const event = events.find(e => e.id === parseInt(eventId));

    if (!event) {
      return res.status(404).render('404', { title: 'Event Not Found' });
    }

    // Validate input
    if (!name || !email || !numberOfTickets) {
      return res.status(400).render('error', {
        title: 'Booking Error',
        message: 'Please fill in all required fields.'
      });
    }

    const ticketCount = parseInt(numberOfTickets);
    if (ticketCount <= 0 || ticketCount > event.availableSeats) {
      return res.status(400).render('error', {
        title: 'Booking Error',
        message: `Invalid number of tickets. Available: ${event.availableSeats}`
      });
    }

    // Create booking
    const bookings = JSON.parse(fs.readFileSync(bookingsFilePath, 'utf8'));
    const booking = {
      id: Date.now(),
      eventId: parseInt(eventId),
      eventName: event.name,
      name,
      email,
      numberOfTickets: ticketCount,
      totalCost: ticketCount * event.price,
      bookingDate: new Date().toLocaleDateString(),
      status: 'Confirmed'
    };

    bookings.push(booking);
    fs.writeFileSync(bookingsFilePath, JSON.stringify(bookings, null, 2));

    // Update available seats
    event.availableSeats -= ticketCount;
    const updatedEvents = events.map(e => e.id === event.id ? event : e);
    fs.writeFileSync(eventsFilePath, JSON.stringify(updatedEvents, null, 2));

    res.render('confirmation', {
      title: 'Booking Confirmation',
      booking,
      event
    });
  } catch (error) {
    console.error('Error creating booking:', error);
    res.status(500).render('error', {
      title: 'Booking Error',
      message: 'Failed to process your booking. Please try again.'
    });
  }
};

module.exports = {
  getBookingPage,
  createBooking
};
