import { useState, useEffect, useCallback } from 'react';
import { tmdb } from '../services/tmdb';
import MediaGrid from '../components/MediaGrid';
import FilterPanel from '../components/FilterPanel';
import LoadingSpinner from '../components/LoadingSpinner';
import { useTmdbApi } from '../hooks/useTmdbApi';

import '../styles/pages/Discover.css';
import '../styles/components/Pagination.css';

const Movies = () => {
    const [filters, setFilters] = useState({
        sort_by: 'popularity.desc',
        with_genres: '',
        primary_release_year: ''
    });
    const [page, setPage] = useState(1);
    const [genres, setGenres] = useState([]);


    useEffect(() => {
        tmdb.getGenres('movie').then(res => setGenres(res.genres || []));
    }, []);

    const fetchMovies = useCallback((p) => tmdb.discoverMovies(page, p), [page]);

    /**
     * @typedef {Object} TmdbResponse
     * @property {Array} results
     * @property {number} total_pages
     * @property {number} page
     */


    /** @type {{ data: TmdbResponse, loading: boolean, error: any }} */
    const { data, loading, error } = useTmdbApi(
        fetchMovies,
        filters,
        [page, filters]
    );

    const handlePageChange = (newPage) => {
        setPage(newPage);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <div className="page container">
            <h1 className="page-title">Discover Movies</h1>
            <FilterPanel filters={filters} setFilters={setFilters} genres={genres} />

            {loading ? (
                <LoadingSpinner />
            ) : error ? (
                <div className="error">Failed to load movies.</div>
            ) : (
                <>
                    <MediaGrid items={data?.results || []} type="movie" />
                    <div className="pagination">
                        <button disabled={page === 1} onClick={() => handlePageChange(page - 1)}>Previous</button>
                        <span>Page {page}</span>
                        <button disabled={page >= (data?.total_pages || 1)} onClick={() => handlePageChange(page + 1)}>Next</button>
                    </div>
                </>
            )}
        </div>
    );
};

export default Movies;
