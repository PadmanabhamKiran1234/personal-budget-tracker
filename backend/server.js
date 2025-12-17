require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const authRoutes = require('./routes/auth');
const txRoutes = require('./routes/transactions');
const catRoutes = require('./routes/categories');
const budgetRoutes = require('./routes/budgets');

const app = express();
app.use(cors());
app.use(express.json());

connectDB(process.env.MONGO_URI);

app.get('/', (req, res) => res.send('Budget API running'));
app.use('/api/auth', authRoutes);
app.use('/api/categories', catRoutes);
app.use('/api/transactions', txRoutes);
app.use('/api/budgets', budgetRoutes);

// error handling
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Server error' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
