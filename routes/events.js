const express = require('express');
const router = express.Router();
const { getEventDetail } = require('../controllers/eventController');

router.get('/:id', getEventDetail);

module.exports = router;
