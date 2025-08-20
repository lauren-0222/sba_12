require('dotenv').config();
const axios = require('axios');

const BASE_URL = 'http://www.omdbapi.com/';


async function searchMovies(req, res) {
  const title = (req.query.title || '').trim();

  if (!title) {
    return res.status(400).json({ error: 'Title query parameter is required' });
  }

  try {
    const { data } = await axios.get(BASE_URL, {
      params: { s: title, apikey: process.env.OMDB_API_KEY }
    });

   
    if (data.Response === 'False') {
      return res.status(404).json({ error: data.Error || 'No movies found' });
    }

   
    const results = (data.Search || []).map(m => ({
      title: m.Title,
      year: m.Year,
      imdbID: m.imdbID,
      type: m.Type,
      poster: m.Poster
    }));

    res.json({ total: results.length, results });
  } catch (err) {
    console.error('searchMovies error:', err.message);
    res.status(500).json({ error: 'Failed to fetch movies' });
  }
}

async function getMovieDetails(req, res) {
  const id = req.params.id;

  if (!id) {
    return res.status(400).json({ error: 'Movie id is required' });
  }

  try {
    const { data } = await axios.get(BASE_URL, {
      params: { i: id, plot: 'full', apikey: process.env.OMDB_API_KEY }
    });

    if (data.Response === 'False') {
      return res.status(404).json({ error: data.Error || 'Movie not found' });
    }

    const movie = {
      title: data.Title,
      year: data.Year,
      rated: data.Rated,
      released: data.Released,
      runtime: data.Runtime,
      genre: data.Genre,
      director: data.Director,
      writer: data.Writer,
      actors: data.Actors,
      plot: data.Plot,
      language: data.Language,
      country: data.Country,
      awards: data.Awards,
      poster: data.Poster,
      ratings: data.Ratings,
      metascore: data.Metascore,
      imdbRating: data.imdbRating,
      imdbVotes: data.imdbVotes,
      imdbID: data.imdbID,
      type: data.Type,
      boxOffice: data.BoxOffice,
      production: data.Production,
      website: data.Website
    };

    res.json(movie);
  } catch (err) {
    console.error('getMovieDetails error:', err.message);
    res.status(500).json({ error: 'Failed to fetch movie details' });
  }
}

module.exports = { searchMovies, getMovieDetails };