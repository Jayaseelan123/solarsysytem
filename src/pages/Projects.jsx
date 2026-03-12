import React from 'react';
import { ArrowRight } from 'lucide-react';
import { FadeIn, StaggerContainer, StaggerItem } from '../components/FadeIn';

const Projects = () => {
  return (
    <div>
      <div className="page-header" style={{background: 'linear-gradient(135deg, var(--grey-light) 0%, var(--primary-light) 100%)'}}>
        <FadeIn direction="up">
          <h1 className="page-title">Our Projects Portfolio</h1>
          <p className="section-subtitle">Delivering world-class solar EPC projects across various regions.</p>
        </FadeIn>
      </div>

      <section className="section">
        <div className="container">
          <StaggerContainer className="grid grid-4" style={{marginBottom: '50px', gap: '20px'}}>
            <StaggerItem className="card" style={{textAlign: 'center', background: 'var(--primary)', color: 'white'}}>
              <h3 style={{fontSize: '3rem', fontWeight: '900', marginBottom: '10px'}}>113+ <span style={{fontSize: '1.5rem'}}>MW</span></h3>
              <p style={{fontSize: '1.1rem', fontWeight: '600'}}>Commissioned</p>
            </StaggerItem>
            <StaggerItem className="card" style={{textAlign: 'center', background: 'var(--text-main)', color: 'white'}}>
              <h3 style={{fontSize: '3rem', fontWeight: '900', marginBottom: '10px', color: 'var(--primary-light)'}}>30+ <span style={{fontSize: '1.5rem'}}>MW</span></h3>
              <p style={{fontSize: '1.1rem', fontWeight: '600', color: 'var(--grey-medium)'}}>In Progress</p>
            </StaggerItem>
            <StaggerItem className="card" style={{textAlign: 'center', border: '3px solid var(--primary)', background: 'white'}}>
              <h3 style={{fontSize: '3rem', fontWeight: '900', color: 'var(--primary-dark)', marginBottom: '10px'}}>13</h3>
              <p style={{color: 'var(--text-main)', fontWeight: 'bold', fontSize: '1.1rem'}}>Projects Completed</p>
            </StaggerItem>
            <StaggerItem className="card" style={{textAlign: 'center', border: '3px solid var(--grey-medium)', background: 'var(--grey-light)'}}>
               <h3 style={{fontSize: '3rem', fontWeight: '900', color: 'var(--text-main)', marginBottom: '10px'}}>3</h3>
              <p style={{color: 'var(--text-muted)', fontWeight: 'bold', fontSize: '1.1rem'}}>Ongoing Projects</p>
            </StaggerItem>
          </StaggerContainer>
          
          <FadeIn direction="up">
            <div style={{textAlign: 'center', marginBottom: '100px', fontSize: '1.4rem', fontWeight: 'bold', color: 'var(--text-main)'}}>
               Successfully serving commercial and industrial clients across 5 regions.
            </div>
          </FadeIn>

          <FadeIn direction="up">
            <h2 className="section-title">Project Delivery Process</h2>
            <p className="section-subtitle" style={{marginBottom: '50px'}}>From bare land to producing gigawatts: our proven 4-phase deployment standard.</p>
          </FadeIn>

          <StaggerContainer className="grid grid-4" style={{gap: '25px', marginTop: '20px'}}>
            {['Site Assessment', 'Custom Engineering', 'Quality Execution', 'Performance Validation'].map((step, index) => (
              <StaggerItem key={index} className="card" style={{position: 'relative', overflow: 'hidden', borderTop: '4px solid var(--primary)', paddingTop: '45px'}}>
                <div style={{
                  position: 'absolute', top: '-10px', right: '-15px', fontSize: '8rem', 
                  fontWeight: '900', color: 'rgba(76, 175, 80, 0.08)', lineHeight: '1', zIndex: 0
                }}>
                  {index + 1}
                </div>
                <div style={{background: 'var(--primary)', color: 'white', display: 'inline-flex', padding: '5px 15px', borderRadius: '20px', fontSize: '0.9rem', fontWeight: 'bold', position: 'absolute', top: '20px', left: '20px'}}>Phase {index + 1}</div>
                <h3 style={{fontSize: '1.4rem', color: 'var(--text-main)', zIndex: 1, position: 'relative', marginTop: '30px'}}>{step}</h3>
                <p style={{marginTop: '15px', color: 'var(--text-muted)', zIndex: 1, position: 'relative', lineHeight: '1.6'}}>
                   {index === 0 && 'Conducting meticulous structural and energy usage audits to lay the groundwork.'}
                   {index === 1 && 'Selecting perfect panel orientation and integrating efficient tier-1 inverters.'}
                   {index === 2 && 'Executing civil and electrical works with zero compromises on engineering standards.'}
                   {index === 3 && 'Rigorous testing to validate generation guarantees and ensure seamless grid connectivity.'}
                </p>
              </StaggerItem>
            ))}
          </StaggerContainer>

        </div>
      </section>
    </div>
  );
};

export default Projects;
