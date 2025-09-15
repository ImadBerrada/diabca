const express = require('express');
const cors = require('cors');
const path = require('path');
const { sequelize } = require('./models'); 
require('dotenv').config();

const app = express();
app.use(cors({
  origin: process.env.NODE_ENV === 'production' 
    ? [process.env.FRONTEND_URL, /\.vercel\.app$/]
    : [
        'http://localhost:3000',
        'http://127.0.0.1:3000'
      ],
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true
}));
// Preflight support for all routes
app.options('*', cors());
app.use(express.json());

// Servir le dossier "uploads" pour permettre l'accès aux images
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Importation des routes
const carRoutes = require('./routes/carRoutes');
const bookingRoutes = require('./routes/bookingRoutes');
const userRoutes = require('./routes/userRoutes');
const reviewRoutes = require('./routes/reviewRoutes');
const rentalRoutes = require('./routes/rentalRoutes');
const feedbackRoutes = require('./routes/feedbackRoutes');
const vidangeRoutes = require('./routes/vidangeRoutes');
const adminRoutes = require('./routes/adminRoutes');

app.use('/api/cars', carRoutes);
app.use('/api/bookings', bookingRoutes); // Route des réservations
app.use('/api/users', userRoutes);
app.use('/api/reviews', reviewRoutes);
app.use('/api/rentals', rentalRoutes);
app.use('/api/feedbacks', feedbackRoutes);
app.use('/api/vidanges', vidangeRoutes);
app.use('/api/admins', adminRoutes);

app.get('/health', (req, res) => {
  res.json({ ok: true, ts: Date.now() });
});

app.get('/', (req, res) => {
  res.send('🚗 Bienvenue sur l’API de location de voitures');
});

// Définition de l'adresse IP et du port depuis .env
const HOST = process.env.HOST || '0.0.0.0';
const PORT = process.env.PORT || 5000;

// For Vercel, we need to export the app instead of listening
if (process.env.NODE_ENV !== 'production') {
  app.listen(PORT, HOST, async () => {
    await sequelize.sync();
    console.log(`🚀 Serveur lancé sur http://${HOST}:${PORT}`);
  });
} else {
  // Initialize database connection for production
  sequelize.sync().then(() => {
    console.log('Database synced for production');
  }).catch(err => {
    console.error('Database sync error:', err);
  });
}

module.exports = app;