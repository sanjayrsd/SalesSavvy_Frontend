import React from 'react';
import { useNavigate } from 'react-router-dom';
import './assets/styles.css'; // Import external CSS

export default function Logo() {
  const navigate = useNavigate();

  return (
    <div className="logo-container" onClick={() => navigate('/customerhome')}>
      <svg width="45" height="45" viewBox="0 0 100 100" xmlns="http://w3.org">
        <rect width="100" height="100" rx="20" fill="#000000" />
        <text x="50%" y="50%" dominant-baseline="central" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="70" fill="#ffffff">S</text>
      </svg>

      <span className="logo-text"> SalesSavvy</span>
    </div>
  );
}