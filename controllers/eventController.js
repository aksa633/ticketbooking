const fs = require('fs');
const path = require('path');

const eventsFilePath = path.join(__dirname, '../data/events.json');

// Load all events
const getAllEvents = (req, res) => {
  try {
    const eventsData = fs.readFileSync(eventsFilePath, 'utf8');
    const events = JSON.parse(eventsData);
    res.render('index', { title: 'Home - Event Booking Platform', events });
  } catch (error) {
    console.error('Error reading events:', error);
    res.status(500).render('error', { title: 'Error', message: 'Failed to load events' });
  }
};

// Get single event details
const getEventDetail = (req, res) => {
  try {
    const { id } = req.params;
    const eventsData = fs.readFileSync(eventsFilePath, 'utf8');
    const events = JSON.parse(eventsData);
    const event = events.find(e => e.id === parseInt(id));

    if (!event) {
      return res.status(404).render('404', { title: 'Event Not Found' });
    }

    // Generate seat layout
    const totalSeats = event.totalSeats;
    const seatsPerRow = 10;
    const rows = Math.ceil(totalSeats / seatsPerRow);
    let seats = [];
    let seatNumber = 1;

    for (let row = 0; row < rows; row++) {
      let rowSeats = [];
      for (let col = 0; col < seatsPerRow; col++) {
        if (seatNumber <= totalSeats) {
          rowSeats.push({
            number: seatNumber,
            available: seatNumber <= event.availableSeats
          });
          seatNumber++;
        }
      }
      seats.push(rowSeats);
    }

    res.render('event-detail', {
      title: `${event.name} - Booking`,
      event,
      seats,
      categories: ['Technology', 'Music', 'Art', 'Business', 'Entertainment', 'Sports']
    });
  } catch (error) {
    console.error('Error reading event:', error);
    res.status(500).render('error', { title: 'Error', message: 'Failed to load event details' });
  }
};

module.exports = {
  getAllEvents,
  getEventDetail
};
