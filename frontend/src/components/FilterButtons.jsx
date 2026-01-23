import React from 'react';

const FilterButtons = ({ activeFilter, onFilterChange }) => {
  const filters = ['all', 'normal', 'overweight', 'obese'];

  const buttonStyle = (filter) => ({
    padding: '8px 16px',
    marginRight: '8px',
    backgroundColor: activeFilter === filter ? '#3b82f6' : '#e5e7eb',
    color: activeFilter === filter ? 'white' : '#374151',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '500',
    textTransform: 'capitalize',
  });

  return (
    <div style={{ marginBottom: '20px' }}>
      {filters.map((filter) => (
        <button
          key={filter}
          onClick={() => onFilterChange(filter)}
          style={buttonStyle(filter)}
        >
          {filter}
        </button>
      ))}
    </div>
  );
};

export default FilterButtons;