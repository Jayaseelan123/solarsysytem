import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Sun, Menu, X } from 'lucide-react';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const navItems = [
    { label: 'Home', path: '/' },
    { label: 'About Us', path: '/about' },
    { label: 'Services', path: '/services' },
    { label: 'Projects', path: '/projects' },
    { label: 'Gallery', path: '/gallery' },
    { label: 'Blogs', path: '/blogs' },
    { label: 'Contact Us', path: '/contact' },
  ];

  return (
    <header className="header">
      <div className="container nav-container">
        <Link to="/" className="logo">
          <Sun size={32} color="var(--primary)" />
          <span>RJ Sunsol</span>
        </Link>
        
        <button className="mobile-menu-btn" onClick={toggleMenu}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        <nav className={`nav-links ${isOpen ? 'active-mobile' : ''}`}>
          {navItems.map((item) => (
            <Link 
              key={item.path} 
              to={item.path}
              className={location.pathname === item.path ? 'active' : ''}
              onClick={() => setIsOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <Link to="/contact" className="btn btn-primary">
            Get Quote
          </Link>
        </nav>
      </div>
      
      {/* Mobile nav styles injected directly for simplicity */}
      <style>{`
        @media (max-width: 768px) {
          .nav-links.active-mobile {
            display: flex;
            flex-direction: column;
            position: absolute;
            top: 80px;
            left: 0;
            right: 0;
            background: white;
            padding: 20px;
            box-shadow: var(--shadow-md);
            z-index: 1000;
          }
          .nav-links.active-mobile a {
            padding: 10px 0;
            width: 100%;
            text-align: center;
          }
          .nav-links.active-mobile .btn {
            margin-top: 10px;
          }
        }
      `}</style>
    </header>
  );
};

export default Header;
