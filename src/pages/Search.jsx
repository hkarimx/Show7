import { useState, useEffect } from 'react';
import { tmdb } from '../services/tmdb';
import MediaGrid from '../components/MediaGrid';
import LoadingSpinner from '../components/LoadingSpinner';

import '../styles/pages/Search.css';

const Search = () => {
    const [query, setQuery] = useState('');
    const [type, setType] = useState('movie');
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(false);


    useEffect(() => {
        const delayDebounceFn = setTimeout(async () => {
            if (query.trim()) {
                setLoading(true);
                try {
                    const res = type === 'movie'
                        ? await tmdb.searchMovies(query)
                        : await tmdb.searchTv(query);
                    setResults(res.results || []);
                } catch (error) {
                    console.error(error);
                } finally {
                    setLoading(false);
                }
            } else {
                setResults([]);
            }
        }, 500);

        return () => clearTimeout(delayDebounceFn);
    }, [query, type]);

    return (
        <div className="page container">
            <div className="search-header">
                <input
                    type="text"
                    placeholder="Search for movies or TV series..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    className="search-input"
                    autoFocus
                />
                <div className="search-type-toggle">
                    <button
                        className={type === 'movie' ? 'active' : ''}
                        onClick={() => setType('movie')}
                    >
                        Movies
                    </button>
                    <button
                        className={type === 'tv' ? 'active' : ''}
                        onClick={() => setType('tv')}
                    >
                        TV Series
                    </button>
                </div>
            </div>

            {loading ? (
                <LoadingSpinner />
            ) : (
                <MediaGrid items={results} type={type} />
            )}

            {!loading && query && results.length === 0 && (
                <div className="no-results">No results found for "{query}"</div>
            )}
        </div>
    );
};

export default Search;
