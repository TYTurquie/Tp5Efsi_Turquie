import axios from 'axios';

const api = axios.create({
  baseURL: 'https://www.omdbapi.com/',
  timeout: 10000,
});

export async function searchMovies(title) {
  const res = await api.get('/', { params: { apikey: '72f3a7e2', s: title } });
  return res.data;
}

export async function fetchMovieById(imdbID) {
  const res = await api.get('/', { params: { apikey: '72f3a7e2', i: imdbID, plot: 'full' } });
  return res.data;
}

export default api;
