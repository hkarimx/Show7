import { useState, useEffect } from 'react';
import { tmdb } from '../services/tmdb';
import MediaGrid from '../components/MediaGrid';
import LoadingSpinner from '../components/LoadingSpinner';
import '../styles/pages/TopRated.css';
import '../styles/components/Pagination.css';

const TopRated = () => {
    const [activeTab, setActiveTab] = useState('movie');
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(0);

    useEffect(() => {
        setPage(1); // Reset page when tab changes
    }, [activeTab]);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            try {
                const res = activeTab === 'movie'
                    ? await tmdb.getTopRatedMovies(page)
                    : await tmdb.getTopRatedTv(page);
                setItems(res.results || []);
                setTotalPages(res.total_pages || 1);
            } catch (error) {
                console.error("Failed to fetch top rated", error);
            } finally {
                setLoading(false);
            }
        };
        void fetchData();
    }, [activeTab, page]);

    const handlePageChange = (newPage) => {
        if (newPage >= 1 && newPage <= totalPages) {
            setPage(newPage);
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    };

    return (
        <div className="page container top-rated-page">
            <header className="page-header">
                <h1 className="page-title">Top Rated</h1>
                <div className="tab-toggle">
                    <button
                        className={activeTab === 'movie' ? 'active' : ''}
                        onClick={() => setActiveTab('movie')}
                    >
                        Movies
                    </button>
                    <button
                        className={activeTab === 'tv' ? 'active' : ''}
                        onClick={() => setActiveTab('tv')}
                    >
                        TV Series
                    </button>
                </div>
            </header>

            {loading ? (
                <LoadingSpinner />
            ) : (
                <>
                    <MediaGrid items={items} type={activeTab} />
                    <div className="pagination">
                        <button
                            disabled={page === 1}
                            onClick={() => handlePageChange(page - 1)}
                        >
                            Previous
                        </button>
                        <span>Page {page}</span>
                        <button
                            disabled={page >= totalPages}
                            onClick={() => handlePageChange(page + 1)}
                        >
                            Next
                        </button>
                    </div>
                </>
            )}
        </div>
    );
};

export default TopRated;
