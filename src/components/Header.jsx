import { Link, useLocation } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { useFavorites } from '../context/FavoritesContext';
import { useState } from 'react';
import '../styles/components/Header.css';

const Header = () => {
  const { theme, toggleTheme } = useTheme();
  const { favorites } = useFavorites();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const isActive = (path) => location.pathname === path ? 'active' : '';

  return (
    <header className="header">
      <div className="container header-content">
        <Link to="/" className="logo">Show7</Link>

        <nav className={`nav-links ${isMobileMenuOpen ? 'open' : ''}`}>
          <Link to="/" className={isActive('/')} onClick={() => setIsMobileMenuOpen(false)}>Home</Link>
          <Link to="/movies" className={isActive('/movies')} onClick={() => setIsMobileMenuOpen(false)}>Movies</Link>
          <Link to="/tv" className={isActive('/tv')} onClick={() => setIsMobileMenuOpen(false)}>TV Series</Link>
          <Link to="/search" className={isActive('/search')} onClick={() => setIsMobileMenuOpen(false)}>Search</Link>
          <Link to="/favorites" className={isActive('/favorites')} onClick={() => setIsMobileMenuOpen(false)}>
            Favorites {favorites.length > 0 && <span className="badge">{favorites.length}</span>}
          </Link>
          <Link to="/top-rated" className={isActive('/top-rated')} onClick={() => setIsMobileMenuOpen(false)}>Top IMDb</Link>
        </nav>

        <div className="header-actions">
          <button onClick={toggleTheme} className="theme-toggle" aria-label="Toggle Theme">
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>
          <button
            className="mobile-menu-btn"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            ☰
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
