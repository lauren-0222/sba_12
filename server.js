require('dotenv').config();              
const express = require('express');
const app = express();

const movieRoutes = require('./routes/movieRoutes');

app.get('/', (req, res) => {
  res.json({ status: 'Movie Finder API is up', docs: '/api' });
});


app.use('/api', movieRoutes);

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});