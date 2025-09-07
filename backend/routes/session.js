// backend/routes/session.js
const express = require('express');
const router = express.Router();
const { createSession } = require('../controllers/sessionController');

router.post('/user-details', createSession);

module.exports = router;
