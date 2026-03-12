import React from 'react';
import { Link } from 'react-router-dom';
import { Sun, Mail, Phone, MapPin, Linkedin, Facebook, Twitter, Instagram } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col" style={{gridColumn: 'span 2'}}>
            <Link to="/" className="logo" style={{color: 'var(--white)', marginBottom: '20px', display: 'flex'}}>
              <Sun size={32} color="var(--primary-light)" />
              <span style={{color: 'var(--primary-light)'}}>RJ Sunsol Green Energy</span>
            </Link>
            <p>
              We design, install, and maintain reliable solar systems that help industries reduce energy costs and achieve sustainability goals across India. Turnkey Solar EPC Solutions for Businesses and Homes.
            </p>
            <div style={{display: 'flex', gap: '15px', marginTop: '20px'}}>
              <a href="#" style={{color: 'var(--white)'}}><Facebook size={20} /></a>
              <a href="#" style={{color: 'var(--white)'}}><Twitter size={20} /></a>
              <a href="#" style={{color: 'var(--white)'}}><Linkedin size={20} /></a>
              <a href="#" style={{color: 'var(--white)'}}><Instagram size={20} /></a>
            </div>
          </div>
          
          <div className="footer-col">
            <h3>Quick Links</h3>
            <ul className="footer-links">
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/services">Services</Link></li>
              <li><Link to="/projects">Projects</Link></li>
              <li><Link to="/gallery">Gallery</Link></li>
              <li><Link to="/blogs">Blogs</Link></li>
              <li><Link to="/contact">Get a Quote</Link></li>
            </ul>
          </div>
          
          <div className="footer-col">
            <h3>Contact Info</h3>
            <ul className="footer-links">
              <li style={{display: 'flex', gap: '10px', alignItems: 'center'}}>
                <MapPin size={18} color="var(--primary)" />
                <span style={{color: 'var(--grey-medium)'}}>123 Industrial Park, Solar City, India</span>
              </li>
              <li style={{display: 'flex', gap: '10px', alignItems: 'center'}}>
                <Phone size={18} color="var(--primary)" />
                <span style={{color: 'var(--grey-medium)'}}>+91 123456789</span>
              </li>
              <li style={{display: 'flex', gap: '10px', alignItems: 'center'}}>
                <Mail size={18} color="var(--primary)" />
                <span style={{color: 'var(--grey-medium)'}}>service@rjsunsol.in</span>
              </li>
              <li style={{display: 'flex', gap: '10px', alignItems: 'center', marginTop: '10px'}}>
                <Link to="/contact" className="btn btn-outline" style={{padding: '8px 16px', fontSize: '0.9rem', color: 'var(--white)', borderColor: 'var(--primary)'}}>Contact Us</Link>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} RJ Sunsol Green Energy. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
