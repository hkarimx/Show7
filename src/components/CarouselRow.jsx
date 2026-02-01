import MediaCard from './MediaCard';
import '../styles/components/CarouselRow.css';

const CarouselRow = ({ title, items, type }) => {
  if (!items || items.length === 0) return null;

  return (
    <section className="carousel-row">
      <div className="container">
        <h2 className="section-title">{title}</h2>
        <div className="carousel-viewport">
          <div className="carousel-track">
            {items.map((item) => (
              <MediaCard key={item.id} item={item} type={type || item.media_type || 'movie'} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CarouselRow;
