import '../styles/components/FilterPanel.css';

const FilterPanel = ({ filters, setFilters, genres, yearKey = 'primary_release_year' }) => {
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFilters(prev => ({ ...prev, [name]: value }));
    };

    return (
        <div className="filter-panel">
            <div className="filter-group">
                <label>Sort By</label>
                <select name="sort_by" value={filters.sort_by} onChange={handleChange}>
                    <option value="popularity.desc">Popularity (High to Low)</option>
                    <option value="popularity.asc">Popularity (Low to High)</option>
                    <option value="vote_average.desc">Rating (High to Low)</option>
                    <option value="vote_count.desc">Vote Count (High to Low)</option>
                    <option value="primary_release_date.desc">Newest</option>
                </select>
            </div>

            <div className="filter-group">
                <label>Genre</label>
                <select name="with_genres" value={filters.with_genres} onChange={handleChange}>
                    <option value="">All Genres</option>
                    {genres.map(g => (
                        <option key={g.id} value={g.id}>{g.name}</option>
                    ))}
                </select>
            </div>

            <div className="filter-group">
                <label>Year</label>
                <input
                    type="number"
                    name={yearKey}
                    placeholder="YYYY"
                    value={filters[yearKey] || ''}
                    onChange={handleChange}
                    min="1900"
                    max="2030"
                />
            </div>
        </div>
    );
};

export default FilterPanel;
