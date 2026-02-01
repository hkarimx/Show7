import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { tmdb, IMAGE_BASE_URL, BACKDROP_BASE_URL } from '../services/tmdb';
import LoadingSpinner from '../components/LoadingSpinner';
import { useFavorites } from '../context/FavoritesContext';
import '../styles/pages/Detail.css';

/**
 * @typedef {Object} MediaDetails
 * @property {string} [title]
 * @property {string} [name]
 * @property {string} [backdrop_path]
 * @property {string} [poster_path]
 * @property {string} [release_date]
 * @property {string} [first_air_date]
 * @property {string} [overview]
 * @property {number} [vote_average]
 * @property {number} [runtime]
 * @property {number} [number_of_seasons]
 * @property {Array<{id: number, name: string}>} [genres]
 * @property {{results: Array<{site: string, type: string, key: string}>}} [videos]
 */

const Detail = () => {
  const { type, id } = useParams();
  const [item, setItem] = useState(/** @type {MediaDetails} */(null));
  const [loading, setLoading] = useState(true);
  const [trailer, setTrailer] = useState(null);
  const { isFavorite, addFavorite, removeFavorite } = useFavorites();

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        /** @type {MediaDetails} */
        const res = type === 'movie'
          ? await tmdb.getMovieDetails(id)
          : await tmdb.getTvDetails(id);
        setItem(res);

        if (res.videos && res.videos.results) {
          const trailerVid = res.videos.results.find(
            vid => vid.site === 'YouTube' && vid.type === 'Trailer'
          );
          setTrailer(trailerVid);
        }
      } catch (error) {
        console.error("Failed to fetch details", error);
      } finally {
        setLoading(false);
      }
    };
    void fetchData();
  }, [type, id]);

  const handleFavoriteClick = () => {
    if (isFavorite(Number(id))) {
      removeFavorite(Number(id));
    } else {
      addFavorite({
        id: Number(id),
        type,
        media_type: type,
        title: item.title || item.name,
        poster_path: item.poster_path,
        vote_average: item.vote_average
      });
    }
  };

  if (loading) return <LoadingSpinner />;
  if (!item) return <div className="error-state">Content not found</div>;

  const backdropUrl = item.backdrop_path ? `${BACKDROP_BASE_URL}${item.backdrop_path}` : '';
  const posterUrl = item.poster_path ? `${IMAGE_BASE_URL}${item.poster_path}` : 'https://via.placeholder.com/300x450';
  const isFav = isFavorite(Number(id));

  return (
    <div className="detail-page">
      <div className="backdrop" style={{ backgroundImage: `url(${backdropUrl})` }}>
        <div className="backdrop-overlay"></div>
      </div>

      <div className="content container">
        <div className="poster-section">
          <img src={posterUrl} alt={item.title || item.name} />
        </div>

        <div className="info-section">
          <h1 className="title">{item.title || item.name}</h1>
          <div className="meta">
            <span className="rating">★ {item.vote_average?.toFixed(1)}</span>
            <span>{item.release_date || item.first_air_date}</span>
            {item.runtime && <span>{item.runtime} min</span>}
            {item.number_of_seasons && <span>{item.number_of_seasons} Seasons</span>}
          </div>

          <div className="genres">
            {item.genres?.map(g => (
              <span key={g.id} className="genre-tag">{g.name}</span>
            ))}
          </div>

          <p className="overview">{item.overview}</p>

          <button
            className={`fav-btn ${isFav ? 'active' : ''}`}
            onClick={handleFavoriteClick}
          >
            {isFav ? '♥ Remove from Favorites' : '♡ Add to Favorites'}
          </button>
        </div>
      </div>

      {trailer && (
        <div className="trailer-section container">
          <h2>Trailer</h2>
          <div className="video-responsive">
            <iframe
              width="853"
              height="480"
              src={`https://www.youtube.com/embed/${trailer.key}`}
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      )}
    </div>
  );
};

export default Detail;
