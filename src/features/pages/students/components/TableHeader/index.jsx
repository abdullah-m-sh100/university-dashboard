// src/components/TableHeader/TableHeader.jsx
import React from 'react';
import './style.css';

const TableHeader = ({ title, onSearch, onFilter, onAdd, totalEntries }) => {
  return (
    <div className="table-header-wrapper">
      <h2 className="table-title">{title}</h2>
      <div className="table-controls">
        <div className="search-box">
          <svg className="search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
          <input 
            type="text" 
            placeholder="Search students..." 
            onChange={(e) => onSearch(e.target.value)} 
          />
        </div>
        
        <button className="btn-filter" onClick={onFilter}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>
          Filter
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m6 9 6 6 6-6"/></svg>
        </button>

        <button className="btn-add" onClick={onAdd}>
          <span>+</span> Add Student
        </button>
      </div>
    </div>
  );
};

export default TableHeader;