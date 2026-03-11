require('dotenv').config(); // Load environment variables from .env
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors'); // Import cors
const { store, addUser, setLoggedInUser, updateUser, deleteUser } = require('./store');
const mongoose = require('mongoose');

// Import route files
const userRoutes = require('./routes/user');

const app = express();
const PORT = process.env.PORT || 5000; // Use the PORT variable from .env or default to 5000

// Enable CORS for all routes
app.use(cors());

// Middleware
app.use(bodyParser.json());

// MongoDB connection
const DB_URI = process.env.DB_URI; // Use the DB_URI variable from .env
mongoose
    .connect(DB_URI)
    .then(() => console.log('MongoDB connected'))
    .catch((err) => console.error('MongoDB connection error:', err));

// Mount API routes (Mongoose-backed, used by React frontend)
app.use('/api/users', userRoutes);

// ============================================================
// Inline Redux store routes (used by public/index.html pages)
// ============================================================

// Add user route (Create)
app.post(`/register`, (req, res) => {
    const { fullName, email, password, dateOfBirth, phone } = req.body;

    if (!fullName || !email || !password || !dateOfBirth || !phone) {
        return res.status(400).json({ message: 'All fields are required' });
    }

    // Add user to store
    store.dispatch(addUser({ fullName, email, password, dateOfBirth, phone }));
    res.status(201).json({ message: 'User registered successfully' });
});

// Login route
app.post('/login', (req, res) => {
    const { email, password } = req.body;

    // Find user in the store
    const users = store.getState().users;
    const user = users.find((u) => u.email === email && u.password === password);

    if (!user) {
        return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Set logged-in user
    store.dispatch(setLoggedInUser(user));
    res.status(200).json({ message: 'Login successful', user });
});

// Get all users (Read)
app.get('/users', (req, res) => {
    const users = store.getState().users;
    res.status(200).json(users);
});

// Update a user by email (Update)
app.put('/users/:email', (req, res) => {
    const { email } = req.params;
    const { fullName, password, dateOfBirth, phone } = req.body;

    const users = store.getState().users;
    const userIndex = users.findIndex((u) => u.email === email);

    if (userIndex === -1) {
        return res.status(404).json({ message: 'User not found' });
    }

    const updatedUser = { ...users[userIndex], fullName, password, dateOfBirth, phone };
    store.dispatch(updateUser({ index: userIndex, user: updatedUser }));

    res.status(200).json({ message: 'User updated successfully', user: updatedUser });
});

// Delete a user by email (Delete)
app.delete('/users/:email', (req, res) => {
    const { email } = req.params;

    const users = store.getState().users;
    const userIndex = users.findIndex((u) => u.email === email);

    if (userIndex === -1) {
        return res.status(404).json({ message: 'User not found' });
    }

    store.dispatch(deleteUser(userIndex));
    res.status(200).json({ message: 'User deleted successfully' });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
