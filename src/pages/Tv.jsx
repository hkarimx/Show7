import { useState, useEffect, useCallback } from 'react';
import { tmdb } from '../services/tmdb';
import MediaGrid from '../components/MediaGrid';
import FilterPanel from '../components/FilterPanel';
import LoadingSpinner from '../components/LoadingSpinner';
import { useTmdbApi } from '../hooks/useTmdbApi';

import '../styles/pages/Discover.css';
import '../styles/components/Pagination.css';

const Tv = () => {
    const [filters, setFilters] = useState({
        sort_by: 'popularity.desc',
        with_genres: '',
        first_air_date_year: '' // Different param for TV
    });
    const [page, setPage] = useState(1);
    const [genres, setGenres] = useState([]);

    useEffect(() => {
        tmdb.getGenres('tv').then(res => setGenres(res.genres || []));
    }, []);

    const fetchTv = useCallback((p) => tmdb.discoverTv(page, p), [page]);

    const { data, loading, error } = useTmdbApi(
        fetchTv,
        filters,
        [page, filters]
    );

    const handlePageChange = (newPage) => {
        setPage(newPage);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <div className="page container">
            <h1 className="page-title">Discover TV Series</h1>
            <FilterPanel
                filters={filters}
                setFilters={setFilters}
                genres={genres}
                yearKey="first_air_date_year"
            />

            {loading ? (
                <LoadingSpinner />
            ) : error ? (
                <div className="error">Failed to load TV series.</div>
            ) : (
                <>
                    <MediaGrid items={data?.results || []} type="tv" />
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

export default Tv;
