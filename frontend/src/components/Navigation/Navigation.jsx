import React from 'react';
import logoUrl from '../../assets/logo.png';
import { HomeIcon, OptimizeIcon, InfoIcon } from '../Icons/Icons';
import './Navigation.css';

const Navigation = ({ currentPage, onPageChange }) => {
  const menuItems = [
    { id: 'home', label: 'Home', icon: HomeIcon },
    { id: 'optimize', label: 'Otimizar', icon: OptimizeIcon },
    { id: 'about', label: 'Sobre', icon: InfoIcon }
  ];

  return (
    <nav className="navigation">
      <div className="nav-container">
        <div className="nav-logo">
          <img src={logoUrl} alt="OmniSync Logo" className="logo-img" />
          <span className="logo-text">OmniSync AI</span>
        </div>
        
        <ul className="nav-menu">
          {menuItems.map(item => {
            const IconComponent = item.icon;
            return (
              <li key={item.id} className="nav-item">
                <button
                  className={`nav-link ${currentPage === item.id ? 'active' : ''}`}
                  onClick={() => onPageChange(item.id)}
                >
                  <span className="nav-icon">
                    <IconComponent size={20} color="currentColor" />
                  </span>
                  <span className="nav-label">{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>

        <div className="nav-mobile-toggle">
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
