const express = require('express');
const cors = require('cors');
require('dotenv').config();
const connectDB = async () => {
    // We already require inside config/db, but let's connect inline or import it
    const connDB = require('./config/db');
    await connDB();
};

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Routes
const apiRoutes = require('./routes/api');
app.use('/api', apiRoutes);

// Health check endpoint
app.get('/health', (req, res) => {
    res.status(200).json({ status: 'OK', uptime: process.uptime() });
});

// Database connection & Startup
const PORT = process.env.PORT || 5000;

const startServer = async () => {
    await connectDB();
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
};

startServer();
