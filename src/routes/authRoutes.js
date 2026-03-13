const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const nodemailer = require('nodemailer');
const crypto = require('crypto');
const User = require('../models/userModel'); // Assuming you have a User schema/model
const router = express.Router();

// JWT Secret (ensure this is set in your .env file)
const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_secret_key';

// Login route
router.post('/login', async (req, res) => {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
        return res.status(400).json({ error: 'Username, email, and password are required' });
    }

    try {
        const user = await User.findOne({ username, email });
        if (!user) {
            return res.status(401).json({ error: 'Invalid username or email' });
        }

        const isPasswordMatch = await bcrypt.compare(password, user.password);
        if (!isPasswordMatch) {
            return res.status(401).json({ error: 'Invalid password' });
        }

        // Generate a JWT token
        const token = jwt.sign({ userId: user._id }, JWT_SECRET, { expiresIn: '1h' });

        return res.status(200).json({
            message: 'Login successful',
            token,
            user: { username: user.username, email: user.email },
        });
    } catch (error) {
        console.error('Error during login:', error);
        return res.status(500).json({ error: 'An error occurred during login' });
    }
});

// Register route
// router.post('/register', async (req, res) => {
//     const { username, email, password } = req.body;

//     if (!username || !email || !password) {
//         return res.status(400).json({ error: 'All fields are required.' });
//     }

//     try {
//         const hashedPassword = await bcrypt.hash(password, 10);
//         const newUser = new User({ username, email, password: hashedPassword });

//         await newUser.save();

//         return res.status(201).json({ message: 'User registered successfully.' });
//     } catch (error) {
//         console.error('Error saving user:', error);
//         return res.status(500).json({ error: 'Failed to register user.' });
//     }
// });

router.post('/register', async (req, res) => {
    try {
      console.log('Incoming request body:', req.body);
  
      const { username, email, password } = req.body;
  
      // Validate input
      if (!username || !email || !password) {
        console.log('Validation failed: Missing fields');
        return res.status(400).json({ error: 'All fields are required.' });
      }
  
      // Check for duplicate email
      const existingUser = await User.findOne({ email });
      if (existingUser) {
        console.log('Validation failed: Email already in use');
        return res.status(409).json({ error: 'Email is already in use.' });
      }
  
      // Hash the password
      const hashedPassword = await bcrypt.hash(password, 10);
  
      // Create and save the user
      const newUser = new User({
        username,
        email,
        password: hashedPassword,
      });
      await newUser.save();
      console.log('User successfully saved to database:', newUser);
  
      // Generate a token
      const token = jwt.sign({ id: newUser._id, username: newUser.username }, process.env.JWT_SECRET, {
        expiresIn: '1h',
      });
  
      res.status(201).json({ message: 'User registered successfully.', token });
    } catch (error) {
      console.error('Error during registration:', error);
  
      if (error.code === 11000) {
        return res.status(409).json({ error: 'Username or email already exists.' });
      }
  
      res.status(500).json({ error: 'Failed to register user.' });
    }
  });
  

// Logout route
router.post('/logout', (req, res) => {
    // Perform any session clearing or other logout-related logic here if required
    console.log('User logged out'); // Log the event
    res.status(200).json({ message: 'Logout successful!' });
});

// Forgot-password route
router.post('/forgot-password', async (req, res) => {
    const { email } = req.body;

    if (!email) {
        return res.status(400).json({ error: 'Email is required' });
    }

    try {
        // Find user by email
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }

        // Generate a reset token
        const resetToken = crypto.randomBytes(20).toString('hex');
        user.resetPasswordToken = resetToken;
        user.resetPasswordExpires = Date.now() + 3600000; // Token valid for 1 hour

        await user.save();

        // Send email
        const transporter = nodemailer.createTransport({
            service: 'Gmail',
            auth: {
                user: process.env.EMAIL_USER, // Your email address
                pass: process.env.EMAIL_PASS  // Your email password
            }
        });

        const mailOptions = {
            to: user.email,
            from: process.env.EMAIL_USER,
            subject: 'Password Reset',
            text: `You are receiving this email because you (or someone else) have requested the reset of your password.\n\n
                   Please click on the following link, or paste it into your browser to complete the process:\n\n
                   http://localhost:5001/reset-password?token=${resetToken}\n\n
                   If you did not request this, please ignore this email and your password will remain unchanged.\n`
        };

        await transporter.sendMail(mailOptions);

        res.status(200).json({ message: 'Password reset email sent' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'An error occurred while processing your request' });
    }
});


router.post('/reset-password', async (req, res) => {
    const { token, newPassword } = req.body;

    if (!token || !newPassword) {
        return res.status(400).json({ error: 'Token and new password are required' });
    }

    try {
        const user = await User.findOne({
            resetPasswordToken: token,
            resetPasswordExpires: { $gt: Date.now() } // Ensure token is not expired
        });

        if (!user) {
            return res.status(400).json({ error: 'Invalid or expired token' });
        }

        // Hash the new password
        const hashedPassword = await bcrypt.hash(newPassword, 10);

        // Update the user's password and clear the token fields
        user.password = hashedPassword;
        user.resetPasswordToken = undefined;
        user.resetPasswordExpires = undefined;

        await user.save();

        res.status(200).json({ message: 'Password has been reset successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'An error occurred while resetting your password' });
    }
});


// Export the router
module.exports = router;
