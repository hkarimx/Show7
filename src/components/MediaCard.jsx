import { Link } from 'react-router-dom';
import { IMAGE_BASE_URL } from '../services/tmdb';
import '../styles/components/MediaCard.css';

const MediaCard = ({ item, type }) => {
  const imageUrl = item.poster_path ? `${IMAGE_BASE_URL}${item.poster_path}` : 'https://via.placeholder.com/500x750?text=No+Image';
  const rating = item.vote_average ? item.vote_average.toFixed(1) : 'NR';
  const title = item.title || item.name;
  const linkTo = `/title/${type || item.media_type || item.type}/${item.id}`;

  return (
    <div className="media-card">
      <Link to={linkTo}>
        <div className="poster-wrapper">
          <img src={imageUrl} alt={title} loading="lazy" />
          <div className="overlay">
            <span className="view-btn">View Details</span>
          </div>
          <div className="rating-badge">★ {rating}</div>
        </div>
        <div className="info">
          <h3>{title}</h3>
          <p>{item.release_date || item.first_air_date ? new Date(item.release_date || item.first_air_date).getFullYear() : 'Unknown'}</p>
        </div>
      </Link>
    </div>
  );
};

export default MediaCard;
