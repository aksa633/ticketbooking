const express = require('express');
const router = express.Router();
const { getBookingPage, createBooking } = require('../controllers/bookingController');

router.get('/new', getBookingPage);
router.post('/create', createBooking);

module.exports = router;
