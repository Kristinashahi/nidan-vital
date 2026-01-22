import React from 'react';

const SearchBar = ({ value, onChange, placeholder = "Search by Patient ID..." }) => {
  return (
    <div style={{ marginBottom: '20px' }}>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        style={{
          width: '100%',
          padding: '12px 16px',
          fontSize: '14px',
          border: '1px solid #d1d5db',
          borderRadius: '4px',
          outline: 'none',
        }}
      />
    </div>
  );
};

export default SearchBar;