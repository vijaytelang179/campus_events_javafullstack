import React from 'react';

const SearchFilters = ({
    searchTerm,
    selectedCategory,
    categoriesList,
    styles,
    setSearchTerm,
    setSelectedCategory,
}) => (
    <div style={styles.filterContainer}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
            <span style={{ fontSize: '14px', fontWeight: '700', color: '#334155' }}>Discover events</span>
            <span style={{ fontSize: '13px', color: '#64748b' }}>Filter by vibe or category</span>
        </div>
        <input
            type="text"
            placeholder="🔍 Search by event title or venue..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={styles.searchBar}
        />
        <div style={styles.categoryPills}>
            <button style={selectedCategory === 'All' ? styles.activePill : styles.inactivePill} onClick={() => setSelectedCategory('All')}>
                All
            </button>
            {categoriesList.map((cat) => (
                <button
                    key={cat}
                    style={selectedCategory === cat ? styles.activePill : styles.inactivePill}
                    onClick={() => setSelectedCategory(cat)}
                >
                    {cat}
                </button>
            ))}
        </div>
    </div>
);

export default SearchFilters;
