const express = require('express');
const cors = require('cors');

const userRoutes = require('./routes/userRoutes');
const revenueRoutes = require('./routes/revenueRoutes');
const usageRoutes = require('./routes/usageRoutes');
const marketingRoutes = require('./routes/marketingRoutes');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 4000;

// Routes
app.use('/api/users', userRoutes);
app.use('/api/revenue', revenueRoutes);
app.use('/api/usage', usageRoutes);
app.use('/api/marketing', marketingRoutes);

app.get('/', (req, res) => res.send('SaaS Analytics API running'));

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
