const express = require('express');
const router = express.Router();
const passport = require('passport');
const { registerUser, loginUser } = require('../controllers/authController');

router.post('/register', registerUser);
router.post('/login', loginUser);

router.post('/logout', (req, res) => {
  req.logout(() => {
    res.json({ message: 'Logged out successfully' });
  });
});


// Google OAuth Routes
router.get('/google', passport.authenticate('google', { scope: ['profile', 'email'] }));

router.get('/google/callback',
  passport.authenticate('google', { failureRedirect: '/' }),
  (req, res) => {
    // Redirect to frontend with info
    // res.redirect(`http://localhost:3000/chat?username=${encodeURIComponent(req.user.username)}&sessionId=${req.user.id}&role=${req.user.role}`);
    res.redirect('http://localhost:3000');
  }
);

// Check login status
router.get('/status', (req, res) => {
  if (req.isAuthenticated && req.isAuthenticated()) {
    // Send user info if logged in
    res.json({ loggedIn: true, user: req.user });
  } else {
    res.status(401).json({ loggedIn: false });
  }
});


module.exports = router;
