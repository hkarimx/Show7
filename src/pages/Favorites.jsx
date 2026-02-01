import { useFavorites } from '../context/FavoritesContext';
import MediaGrid from '../components/MediaGrid';

import '../styles/pages/Favorites.css';

const Favorites = () => {
  const { favorites, clearFavorites } = useFavorites();

  return (
    <div className="page container">
      <div className="favorites-header">
        <h1 className="page-title">My Favorites</h1>
        {favorites.length > 0 && (
          <button onClick={clearFavorites} className="clear-btn">Clear All</button>
        )}
      </div>

      {favorites.length > 0 ? (
        <MediaGrid items={favorites} />
      ) : (
        <div className="empty-state">
          <p>You haven't added any favorites yet.</p>
          <p>Browse movies and TV shows to add them to your list!</p>
        </div>
      )}
    </div>
  );
};

export default Favorites;
