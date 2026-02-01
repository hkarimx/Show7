/** @type {string} */
const API_KEY = import.meta.env['VITE_TMDB_API_KEY'];
const BASE_URL = 'https://api.themoviedb.org/3';
export const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';
export const BACKDROP_BASE_URL = 'https://image.tmdb.org/t/p/original';

const fetchTmdb = async (endpoint, params = {}) => {
    const url = new URL(`${BASE_URL}${endpoint}`);
    url.searchParams.append('api_key', API_KEY);
    Object.keys(params).forEach(key => url.searchParams.append(key, params[key]));

    const response = await fetch(url.toString());
    if (!response.ok) {
        throw new Error(`TMDB API Error: ${response.statusText}`);
    }
    return response.json();
};

export const tmdb = {
    getTrendingMovies: () => fetchTmdb('/trending/movie/week'),
    getTrendingTv: () => fetchTmdb('/trending/tv/week'),
    getTopRatedMovies: (page = 1) => fetchTmdb('/movie/top_rated', { page }),
    getTopRatedTv: (page = 1) => fetchTmdb('/tv/top_rated', { page }),

    discoverMovies: (page = 1, filters = {}) => fetchTmdb('/discover/movie', { page, ...filters }),
    discoverTv: (page = 1, filters = {}) => fetchTmdb('/discover/tv', { page, ...filters }),


    searchMovies: (query, page = 1) => fetchTmdb('/search/movie', { query, page }),
    searchTv: (query, page = 1) => fetchTmdb('/search/tv', { query, page }),

    getMovieDetails: (id) => fetchTmdb(`/movie/${id}`, { append_to_response: 'videos,credits' }),
    getTvDetails: (id) => fetchTmdb(`/tv/${id}`, { append_to_response: 'videos,credits' }),

    getGenres: (type = 'movie') => fetchTmdb(`/genre/${type}/list`),
};
