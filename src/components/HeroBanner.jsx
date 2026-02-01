import { Link } from 'react-router-dom';
import PropTypes from 'prop-types';
import { BACKDROP_BASE_URL } from '../services/tmdb';
import '../styles/components/HeroBanner.css';

const HeroBanner = ({ item, type = 'movie' }) => {
  if (!item) return <div className="hero-skeleton"></div>;

  const backdropUrl = item.backdrop_path ? `${BACKDROP_BASE_URL}${item.backdrop_path}` : '';

  return (
    <div className="hero-banner" style={{ backgroundImage: `url(${backdropUrl})` }}>
      <div className="hero-overlay">
        <div className="container hero-content">
          <h1 className="hero-title">{item.title || item.name}</h1>
          <div className="hero-meta">
            <span className="rating">★ {item.vote_average?.toFixed(1)}</span>
            <span className="date">{item.release_date || item.first_air_date}</span>
          </div>
          <p className="hero-overview">{item.overview}</p>
          <div className="hero-actions">
            <Link to={`/title/${type}/${item.id}`} className="btn btn-primary">
              Watch Trailer
            </Link>
            <Link to={`/title/${type}/${item.id}`} className="btn btn-secondary">
              More Info
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

HeroBanner.propTypes = {
  item: PropTypes.shape({
    backdrop_path: PropTypes.string,
    title: PropTypes.string,
    name: PropTypes.string,
    vote_average: PropTypes.number,
    release_date: PropTypes.string,
    first_air_date: PropTypes.string,
    overview: PropTypes.string,
    id: PropTypes.number,
  }),
  type: PropTypes.string,
};

export default HeroBanner;
