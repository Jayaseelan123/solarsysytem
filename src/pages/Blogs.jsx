import React from 'react';
import { FadeIn, StaggerContainer, StaggerItem } from '../components/FadeIn';

const Blogs = () => {
  const blogs = [
    {
      title: 'How Turnkey EPC Solves Your Industrial Energy Woes',
      date: 'March 10, 2026',
      desc: 'Discover how end-to-end solar EPC services simplify the transition from fossil fuels to reliable green energy for heavy industries.',
      img: '/solar_blog.png'
    },
    {
      title: 'Top 5 Benefits of Solar for Commercial Spaces',
      date: 'February 22, 2026',
      desc: 'Apart from cutting electricity bills drastically, see how adopting a solar power system improves environmental compliance.',
      img: 'https://images.unsplash.com/photo-1509391366360-525c539d1e50?w=1000&q=80'
    },
    {
      title: 'Maintenance Made Easy: Preventing Solar Output Drain',
      date: 'January 15, 2026',
      desc: 'Understand the critical checks necessary during the Operations and Maintenance phase to secure a steady ROI.',
      img: 'https://images.unsplash.com/photo-1613665813446-82a78c468e1d?w=1000&q=80'
    }
  ];

  return (
    <div>
      <div className="page-header" style={{background: 'linear-gradient(135deg, var(--grey-light) 0%, var(--primary-light) 100%)'}}>
         <FadeIn direction="up">
           <h1 className="page-title">Industry Insights & Blogs</h1>
           <p className="section-subtitle">Stay updated with the latest trends and guides in commercial and residential solar technology.</p>
         </FadeIn>
      </div>

      <section className="section">
        <div className="container">
          <StaggerContainer className="grid grid-3" style={{gap: '30px'}}>
            {blogs.map((blog, idx) => (
              <StaggerItem key={idx} className="card" style={{padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column', border: 'none', boxShadow: 'var(--shadow-md)'}}>
                <img src={blog.img} alt={blog.title} style={{width: '100%', height: '250px', objectFit: 'cover', transition: 'var(--transition-smooth)'}} 
                     onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                     onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'} />
                <div style={{padding: '30px', flex: 1, display: 'flex', flexDirection: 'column', background: 'white', position: 'relative', zIndex: 1}}>
                  <span style={{color: 'var(--primary)', fontWeight: 'bold', fontSize: '0.95rem', marginBottom: '15px'}}>{blog.date}</span>
                  <h3 style={{fontSize: '1.4rem', marginBottom: '15px', color: 'var(--text-main)', lineHeight: '1.4'}}>{blog.title}</h3>
                  <p style={{color: 'var(--text-muted)', marginBottom: '25px', flex: 1, lineHeight: '1.6'}}>{blog.desc}</p>
                  <button className="btn btn-outline" style={{width: '100%', borderWidth: '2px', padding: '12px'}}>Read More</button>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>
    </div>
  );
};

export default Blogs;
