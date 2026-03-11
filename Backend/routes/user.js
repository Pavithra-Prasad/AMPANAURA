// Backend User Routes - Full CRUD operations with authentication
// Uses Express Router, bcrypt for password hashing, JWT for auth, Mongoose for MongoDB

const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const isAdmin = require('../middlewares/authMiddleware');

// ============================================================
// CREATE - Register a new user
// POST /api/users/register
// ============================================================
router.post('/register', async (req, res) => {
    try {
        const { fullName, email, password, dateOfBirth, phone, role } = req.body;

        // Validate all required fields
        if (!fullName || !email || !password || !dateOfBirth || !phone) {
            return res.status(400).json({ message: 'All fields are required' });
        }

        // Check if user already exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: 'User already exists' });
        }

        // Hash the password before saving
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create and save new user document
        const newUser = new User({
            fullName,
            email,
            password: hashedPassword,
            dateOfBirth,
            phone,
            role: role || 'user',
        });
        await newUser.save();

        res.status(201).json({ message: 'User registered successfully' });
    } catch (err) {
        console.error(err);
        // Return Mongoose validation errors as user-friendly messages
        if (err.name === 'ValidationError') {
            const messages = Object.values(err.errors).map(e => {
                if (e.path === 'phone') return 'Phone must be in format 123-456-7890';
                if (e.path === 'email') return 'Email must be a valid @gmail.com address';
                if (e.path === 'fullName') return 'Full name must be 3-20 characters';
                if (e.path === 'password') return 'Password must be at least 6 characters';
                return e.message;
            });
            return res.status(400).json({ message: messages.join('. ') });
        }
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

// ============================================================
// LOGIN - Authenticate user and return JWT
// POST /api/users/login
// ============================================================
router.post('/login', async (req, res) => {
    const { email, password } = req.body;

    try {
        // Find user by email
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: 'Invalid email or password' });
        }

        // Compare provided password with hashed password in DB
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: 'Invalid email or password' });
        }

        // Generate JWT token with 1-hour expiry
        const token = jwt.sign(
            { id: user._id, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: '1h' }
        );

        res.status(200).json({
            message: 'Login successful',
            token,
            user: { id: user._id, fullName: user.fullName, email: user.email, role: user.role }
        });
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
});

// ============================================================
// READ - Get all users (Admin only)
// GET /api/users/admin/users
// ============================================================
router.get('/admin/users', isAdmin, async (req, res) => {
    try {
        // Exclude password field from results for security
        const users = await User.find().select('-password');
        res.status(200).json(users);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
});

// ============================================================
// READ - Get single user by ID
// GET /api/users/:id
// ============================================================
router.get('/:id', async (req, res) => {
    try {
        const user = await User.findById(req.params.id).select('-password');
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.status(200).json(user);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// ============================================================
// UPDATE - Update user profile
// PUT /api/users/:id
// ============================================================
router.put('/:id', async (req, res) => {
    try {
        const { fullName, phone, dateOfBirth } = req.body;

        // Build update object with only provided fields
        const updateData = {};
        if (fullName) updateData.fullName = fullName;
        if (phone) updateData.phone = phone;
        if (dateOfBirth) updateData.dateOfBirth = dateOfBirth;

        // Find and update user, return the updated document
        const updatedUser = await User.findByIdAndUpdate(
            req.params.id,
            updateData,
            { new: true, runValidators: true }
        ).select('-password');

        if (!updatedUser) {
            return res.status(404).json({ message: 'User not found' });
        }

        res.status(200).json({ message: 'User updated successfully', user: updatedUser });
    } catch (error) {
        // Handle validation errors on update
        if (error.name === 'ValidationError') {
            const messages = Object.values(error.errors).map(e => e.message);
            return res.status(400).json({ message: messages.join('. ') });
        }
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// ============================================================
// DELETE - Delete user by ID (Admin only)
// DELETE /api/users/:id
// ============================================================
router.delete('/:id', isAdmin, async (req, res) => {
    try {
        const deletedUser = await User.findByIdAndDelete(req.params.id);

        if (!deletedUser) {
            return res.status(404).json({ message: 'User not found' });
        }

        res.status(200).json({ message: 'User deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

module.exports = router;
