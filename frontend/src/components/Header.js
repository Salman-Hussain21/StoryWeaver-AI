import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BookOpen, Sparkles } from 'lucide-react';

const Header = () => {
  const location = useLocation();

  return (
    <header className="header">
      <div className="container">
        <nav className="nav">
          <Link to="/" className="logo">
            <Sparkles size={28} />
            StoryWeaver AI
          </Link>
          <ul className="nav-links">
            <li>
              <Link 
                to="/" 
                className={location.pathname === '/' ? 'active' : ''}
              >
                Create
              </Link>
            </li>
            <li>
              <Link 
                to="/history" 
                className={location.pathname === '/history' ? 'active' : ''}
              >
                History
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;