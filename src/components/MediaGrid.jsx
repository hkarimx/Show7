import MediaCard from './MediaCard';
import '../styles/components/MediaGrid.css';

const MediaGrid = ({ items, type }) => {
  if (!items || items.length === 0) {
    return <div className="no-results">No results found.</div>;
  }

  return (
    <div className="media-grid">
      {items.map(item => (
        <MediaCard key={item.id} item={item} type={type || item.media_type} />
      ))}
    </div>
  );
};

export default MediaGrid;
