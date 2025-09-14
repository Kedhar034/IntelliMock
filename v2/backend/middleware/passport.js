const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const pool = require('../db');
require('dotenv').config();

passport.serializeUser((user, done) => {
  done(null, user.id);
});

passport.deserializeUser(async (id, done) => {
  try {
    const res = await pool.query('SELECT id, username, role FROM users WHERE id = $1', [id]);
    if (res.rows.length === 0) {
      return done(null, false);
    }
    done(null, res.rows[0]);
  } catch (err) {
    done(err, null);
  }
});

passport.use(new GoogleStrategy({
  clientID: process.env.GOOGLE_CLIENT_ID,
  clientSecret: process.env.GOOGLE_CLIENT_SECRET,
  callbackURL: "/api/auth/google/callback"
},
async (accessToken, refreshToken, profile, done) => {
  try {
    const googleId = profile.id;
    const email = profile.emails?.[0]?.value;
    const username = profile.displayName || email;

    // Try finding user by google_id
    let userRes = await pool.query('SELECT * FROM users WHERE google_id = $1', [googleId]);
    if (userRes.rows.length === 0) {
      // If no user, check if email already exists for local user
      const emailRes = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
      if (emailRes.rows.length > 0) {
        // Update that user with google_id for linking accounts
        userRes = await pool.query(
          'UPDATE users SET google_id = $1, updated_at = now() WHERE email = $2 RETURNING *',
          [googleId, email]
        );
      } else {
        // Create new user
        userRes = await pool.query(
          'INSERT INTO users (username, email, google_id, role) VALUES ($1, $2, $3, $4) RETURNING *',
          [username, email, googleId, 'user']
        );
      }
    }
    return done(null, userRes.rows[0]);
  } catch (err) {
    return done(err, null);
  }
}));
