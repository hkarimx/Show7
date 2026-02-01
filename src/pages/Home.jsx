import { useEffect, useState, useMemo } from 'react';
import { tmdb } from '../services/tmdb';
import HeroBanner from '../components/HeroBanner';
import CarouselRow from '../components/CarouselRow';
import LoadingSpinner from '../components/LoadingSpinner';

const Home = () => {
    const [trendingMovies, setTrendingMovies] = useState([]);
    const [trendingTv, setTrendingTv] = useState([]);
    const [topRatedMovies, setTopRatedMovies] = useState([]);
    const [topRatedTv, setTopRatedTv] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchAll = async () => {
            try {
                const [tm, tt, trm, trt] = await Promise.all([
                    tmdb.getTrendingMovies(),
                    tmdb.getTrendingTv(),
                    tmdb.getTopRatedMovies(),
                    tmdb.getTopRatedTv()
                ]);
                setTrendingMovies(tm.results);
                setTrendingTv(tt.results);
                setTopRatedMovies(trm.results);
                setTopRatedTv(trt.results);
            } catch (err) {
                console.error("Failed to fetch home data", err);
            } finally {
                setLoading(false);
            }
        };
        void fetchAll();
    }, []);

    const heroItem = useMemo(() => {
        if (trendingMovies.length > 0) {
            const randomIdx = Math.floor(Math.random() * Math.min(5, trendingMovies.length));
            return trendingMovies[randomIdx];
        }
        return null;
    }, [trendingMovies]);

    if (loading) return <LoadingSpinner />;

    return (
        <div className="home-page">
            <HeroBanner item={heroItem} type="movie" />
            <div className="container">
                <CarouselRow title="Trending Movies" items={trendingMovies} type="movie" />
                <CarouselRow title="Trending TV Series" items={trendingTv} type="tv" />
                <CarouselRow title="Top Rated Movies" items={topRatedMovies} type="movie" />
                <CarouselRow title="Top Rated TV" items={topRatedTv} type="tv" />
            </div>
        </div>
    );
};

export default Home;
