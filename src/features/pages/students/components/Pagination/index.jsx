// src/components/Pagination/Pagination.jsx
import React from 'react';
import './style.css';

const Pagination = ({ startEntry, endEntry, totalEntries, currentPage, totalPages, onPageChange }) => {
  return (
    <div className="pagination-container">
      <div className="pagination-info">
        Showing {startEntry} to {endEntry} of {totalEntries.toLocaleString()} entries
      </div>
      <div className="pagination-buttons">
        <button className="page-nav-btn" disabled={currentPage === 1}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m15 18-6-6 6-6"/></svg>
        </button>
        
        <button className={`page-number-btn ${currentPage === 1 ? 'active' : ''}`}>1</button>
        <button className="page-number-btn">2</button>
        <button className="page-number-btn">3</button>
        <span className="pagination-ellipsis">...</span>
        <button className="page-number-btn">250</button>
        
        <button className="page-nav-btn">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m9 18 6-6-6-6"/></svg>
        </button>
      </div>
    </div>
  );
};

export default Pagination;