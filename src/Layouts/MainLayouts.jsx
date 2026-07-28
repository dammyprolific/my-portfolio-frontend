import React, { useState } from 'react';
import { NavLink, Outlet, Link } from 'react-router-dom';
import { FiMenu, FiX, FiMoon, FiSun } from 'react-icons/fi';
import logo from '../assets/logo.svg';
import './MainLayouts.css';

const tabs = [
  { to: '/', label: 'Home.jsx', end: true },
  { to: '/about', label: 'About.jsx' },
  { to: '/projects', label: 'Projects.jsx' },
  { to: '/skills', label: 'Skills.jsx' },
  { to: '/experience', label: 'Experience.jsx' },
  { to: '/education', label: 'Education.jsx' },
  { to: '/contact', label: 'Contact.jsx' },
];

const MainLayouts = ({ darkMode, toggleDarkMode }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="app-shell">
      <header className="editor-nav">
        <div className="editor-nav-inner">
          <Link to="/" className="editor-brand">
            <img src={logo} alt="Damilare Adeyemi logo" className="brand-mark" />
            <span className="brand-name">My Portfolio</span>
          </Link>

          <button
            className="menu-toggle"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <FiX /> : <FiMenu />}
          </button>

          <nav className={`tab-list ${menuOpen ? 'tab-list-open' : ''}`}>
            {tabs.map((tab) => (
              <NavLink
                key={tab.to}
                to={tab.to}
                end={tab.end}
                className={({ isActive }) => `tab ${isActive ? 'tab-active' : ''}`}
                onClick={() => setMenuOpen(false)}
              >
                {tab.label}
              </NavLink>
            ))}
            <button
              className="tab theme-toggle"
              onClick={toggleDarkMode}
              aria-label="Toggle color theme"
              type="button"
            >
              {darkMode ? <FiSun /> : <FiMoon />}
            </button>
          </nav>
        </div>
      </header>

      <main>
        <Outlet />
      </main>

      <footer className="site-footer">
        <p>
          <span className="font-mono"> built with React + Django</span>
          <br />
          © {new Date().getFullYear()} Adeyemi Damilare Tomisin. All rights reserved.
        </p>
      </footer>
    </div>
  );
};

export default MainLayouts;
