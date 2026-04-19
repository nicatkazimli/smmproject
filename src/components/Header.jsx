import React, { useState } from "react";
import "./Header.css";

export default function HeroHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <section id="home" className="hero">
      <div className="hero-container">
        
        {/* Üst hissə - Status və Toggle */}
        <div className="hero-top">
          <span className="status">Open to work</span>
          
          {/* Mobile Menu Toggle - Mütləq wrapper-dən kənarda olmalıdır */}
          <div className={`menu-toggle ${isMenuOpen ? "active" : ""}`} onClick={toggleMenu}>
            <div className="hamburger"></div>
          </div>

        </div>

        {/* Mətn məzmunu - Aşağı sürüşdürülmüş variant */}
        <div className="hero-content">
          <p className="role">SMM Specialist</p>
          <h1>
            Naila <br /> Abuzarova
          </h1>

          {/* Statistika - Mobildə yığcam variant */}
          <div className="hero-stats">
            <div className="stat-item">
              <span className="stat-value">500%</span>
              <span className="stat-label">Organic Growth</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <span className="stat-value">12+</span>
              <span className="stat-label">Global Brands</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <span className="stat-value">24/7</span>
              <span className="stat-label">Trend Monitoring</span>
            </div>
          </div>
        </div>

        {/* Fullscreen Overlay Menu */}
        <div className={`hero-nav-wrapper ${isMenuOpen ? "nav-open" : ""}`}>
          <nav className="hero-nav">
            <a href="#home" className="nav-item active" onClick={() => setIsMenuOpen(false)}>
              <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
              <span>Home</span>
            </a>
            <a href="#about" className="nav-item" onClick={() => setIsMenuOpen(false)}>
              <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
              <span>About</span>
            </a>
            <a href="#portfolio" className="nav-item" onClick={() => setIsMenuOpen(false)}>
              <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><rect width="20" height="14" x="2" y="7" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>
              <span>Portfolio</span>
            </a>
            <a href="#contact" className="nav-item" onClick={() => setIsMenuOpen(false)}>
              <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
              <span>Contact</span>
            </a>
          </nav>
        </div>
      </div>
    </section>
  );
}