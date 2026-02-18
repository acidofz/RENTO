const express = require('express');
const cors = require('cors');
const db = require('./database');
const authRoutes = require('./routes/auth');
const listingRoutes = require('./routes/listings');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/listings', listingRoutes);
app.use('/api/contracts', require('./routes/contracts'));

app.get('/', (req, res) => {
    res.send('Welcome to Rento API');
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
