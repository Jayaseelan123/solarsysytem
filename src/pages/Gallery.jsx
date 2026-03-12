import React from 'react';
import { FadeIn, StaggerContainer, StaggerItem } from '../components/FadeIn';

const Gallery = () => {
  const images = [
    '/solar_gallery.png',
    '/solar_hero_bg.png',
    'https://images.unsplash.com/photo-1611365892502-8646b97607fc?w=1000&q=80',
    'https://images.unsplash.com/photo-1613665813446-82a78c468e1d?w=1000&q=80',
    'https://images.unsplash.com/photo-1521618755572-156ae0cdd74d?w=1000&q=80',
    'https://images.unsplash.com/photo-1548611635-b6e7827d7d4a?w=1000&q=80',
  ];

  return (
    <div>
      <div className="page-header" style={{background: 'linear-gradient(135deg, var(--grey-light) 0%, var(--primary-light) 100%)'}}>
        <FadeIn direction="up">
          <h1 className="page-title">Project Gallery</h1>
          <p className="section-subtitle">Visual highlights of our state-of-the-art solar installations.</p>
        </FadeIn>
      </div>

      <section className="section">
        <div className="container">
          <StaggerContainer className="grid grid-3" style={{gap: '30px'}}>
            {images.map((src, idx) => (
              <StaggerItem key={idx} style={{
                borderRadius: 'var(--border-radius)',
                overflow: 'hidden',
                boxShadow: 'var(--shadow-md)',
                height: '350px',
                position: 'relative',
                cursor: 'pointer'
              }}>
                <img 
                  src={src} 
                  alt={`Solar Installation ${idx + 1}`} 
                  style={{width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease'}}
                  onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
                  onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
                />
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>
    </div>
  );
};

export default Gallery;
