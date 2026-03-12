import React from 'react';
import { FadeIn, StaggerContainer, StaggerItem } from '../components/FadeIn';

const About = () => {
  return (
    <div>
      <div className="page-header" style={{
        backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('/solar_about_bg.png')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
        color: 'white'
      }}>
        <FadeIn direction="up">
          <h1 className="page-title" style={{color: 'white'}}>About RJ Sunsol Green Energy</h1>
          <p className="section-subtitle" style={{color: '#e2e8f0'}}>Leading the transition to sustainable energy through robust solar engineering.</p>
        </FadeIn>
      </div>
      
      <section className="section">
        <div className="container">
          <div className="grid" style={{gridTemplateColumns: '1fr 1fr', alignItems: 'center', gap: '50px'}}>
            <FadeIn direction="right">
              <h2 style={{fontSize: '2.5rem', marginBottom: '20px', fontWeight: '800'}}>Company Background</h2>
              <p style={{marginBottom: '20px', color: 'var(--text-muted)', fontSize: '1.1rem', lineHeight: '1.8'}}>
                RJ Sunsol Green Energy is an established Solar EPC (Engineering, Procurement, and Construction) company dedicated to providing high-performance solar solutions. With deep expertise in handling complex industrial and commercial energy projects, we design systems that generate maximum yield and ensure faster returns on investment.
              </p>
              <p style={{color: 'var(--text-muted)', fontSize: '1.1rem', lineHeight: '1.8'}}>
                We work across five different regions, delivering top-tier end-to-end solar solutions, from the initial site assessment up to lifelong operation and maintenance. Our focus is ensuring 100% customer satisfaction while leading the industry's shift towards green energy models.
              </p>
            </FadeIn>
            <FadeIn direction="left" style={{background: 'var(--primary-dark)', color: 'white', padding: '50px', borderRadius: 'var(--border-radius)', boxShadow: 'var(--shadow-lg)'}}>
              <h3 style={{marginBottom: '20px', fontSize: '1.8rem', color: 'var(--primary-light)'}}>Our Mission & Vision</h3>
              <p style={{marginBottom: '25px', color: 'white', fontSize: '1.1rem', lineHeight: '1.6'}}>
                <strong style={{color: 'var(--primary)', fontSize: '1.2rem'}}>Mission:</strong> To empower industries, businesses, and homes with reliable and affordable solar energy solutions, minimizing their carbon footprint and electricity expenses.
              </p>
              <p style={{color: 'white', fontSize: '1.1rem', lineHeight: '1.6'}}>
                <strong style={{color: 'var(--primary)', fontSize: '1.2rem'}}>Vision:</strong> To be the most trusted and technically advanced Solar EPC provider in the region, bridging the gap between energy demands and sustainable solutions.
              </p>
            </FadeIn>
          </div>
          
          <div style={{marginTop: '100px'}}>
            <FadeIn direction="up">
              <h2 className="section-title">Our Core Values</h2>
              <p className="section-subtitle" style={{marginBottom: '40px'}}>The principles that guide everything we do.</p>
            </FadeIn>
            
            <StaggerContainer className="grid grid-3">
              <StaggerItem className="card" style={{borderTop: '5px solid var(--primary)'}}>
                <div style={{background: 'var(--primary-light)', width: '60px', height: '60px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '20px'}}>
                  <span style={{fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--primary-dark)'}}>01</span>
                </div>
                <h3 style={{marginBottom: '10px', color: 'var(--text-main)', fontSize: '1.4rem'}}>Quality First</h3>
                <p style={{color: 'var(--text-muted)'}}>We never compromise on the quality of equipment, choosing only Tier-1 components and top-grade structural materials for longevity.</p>
              </StaggerItem>
              <StaggerItem className="card" style={{borderTop: '5px solid var(--primary-dark)'}}>
                <div style={{background: 'var(--primary-light)', width: '60px', height: '60px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '20px'}}>
                  <span style={{fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--primary-dark)'}}>02</span>
                </div>
                <h3 style={{marginBottom: '10px', color: 'var(--text-main)', fontSize: '1.4rem'}}>Customer Centricity</h3>
                <p style={{color: 'var(--text-muted)'}}>Tailoring every project to meet the unique energy needs of our clients with bespoke engineering approaches.</p>
              </StaggerItem>
              <StaggerItem className="card" style={{borderTop: '5px solid var(--primary)'}}>
                <div style={{background: 'var(--primary-light)', width: '60px', height: '60px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '20px'}}>
                  <span style={{fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--primary-dark)'}}>03</span>
                </div>
                <h3 style={{marginBottom: '10px', color: 'var(--text-main)', fontSize: '1.4rem'}}>Technical Innovation</h3>
                <p style={{color: 'var(--text-muted)'}}>Applying modern technologies, tracking software, and micro-inverters to push the efficiency of our solar farms to their theoretical peaks.</p>
              </StaggerItem>
            </StaggerContainer>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
