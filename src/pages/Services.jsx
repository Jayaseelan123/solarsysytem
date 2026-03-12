import React from 'react';
import { Link } from 'react-router-dom';
import { Truck, PenTool, BarChart, Settings, Home, ShieldCheck } from 'lucide-react';
import { FadeIn, StaggerContainer, StaggerItem } from '../components/FadeIn';

const Services = () => {
  const services = [
    {
      icon: <Settings size={40} color="var(--primary-dark)" />,
      title: 'EPC (Engineering, Procurement & Construction)',
      desc: 'Our full-fledged EPC services cover everything from design and procurement to building robust solar plants for major commercial clients. We handle the complexity so you do not have to.'
    },
    {
      icon: <PenTool size={40} color="var(--primary-dark)" />,
      title: 'Installation & Commissioning',
      desc: 'Expert on-site handling ensuring proper mounting, precise array angles, and electrical integration, leading to faster grid synchronization and zero safety hazards.'
    },
    {
      icon: <BarChart size={40} color="var(--primary-dark)" />,
      title: 'Project Management Consultation',
      desc: 'Professional consultation for clients starting their solar journey, providing feasibility studies, yield projections, and detailed planning mapping strict ROIs.'
    },
    {
      icon: <ShieldCheck size={40} color="var(--primary-dark)" />,
      title: 'Service & Maintenance',
      desc: 'Long-term O&M contracts that guarantee optimal generation, rutine cleaning cycles, preventive maintenance, and immediate breakdown responses within 24 hours.'
    },
    {
      icon: <Home size={40} color="var(--primary-dark)" />,
      title: 'Residential Rooftop Solar',
      desc: 'Aesthetic and highly efficient rooftop installations meant to completely power large households, providing absolute energy independence from rising grid costs.'
    },
    {
      icon: <Truck size={40} color="var(--primary-dark)" />,
      title: 'Other Solar Services',
      desc: 'We supply high-grade solar panels, string inverters, and BOS components. Additionally providing upgradation strategies for underperforming, aging solar power plants.'
    }
  ];

  return (
    <div>
      <div className="page-header" style={{
        backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('/solar_services_bg.png')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
        color: 'white'
      }}>
        <FadeIn direction="up">
          <h1 className="page-title" style={{color: 'white'}}>Our Services</h1>
          <p className="section-subtitle" style={{color: '#e2e8f0'}}>We offer comprehensive energy solutions customized for superior commercial yields.</p>
        </FadeIn>
      </div>
      
      <section className="section">
        <div className="container">
          <StaggerContainer className="grid grid-2" style={{gap: '40px'}}>
            {services.map((service, index) => (
              <StaggerItem key={index} className="card" style={{display: 'flex', gap: '25px', alignItems: 'flex-start', padding: '40px'}}>
                <div style={{background: 'var(--primary-light)', padding: '20px', borderRadius: '50%', flexShrink: 0, boxShadow: '0 4px 10px rgba(76,175,80,0.2)'}}>
                  {service.icon}
                </div>
                <div>
                  <h3 style={{fontSize: '1.4rem', marginBottom: '15px', color: 'var(--text-main)'}}>{service.title}</h3>
                  <p style={{color: 'var(--text-muted)', lineHeight: '1.7', fontSize: '1.05rem'}}>{service.desc}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
          
          <FadeIn direction="up">
            <div style={{
              marginTop: '80px', 
              textAlign: 'center', 
              background: 'linear-gradient(to right, var(--primary-dark), var(--primary))', 
              padding: '70px', 
              borderRadius: 'var(--border-radius)',
              color: 'white',
              boxShadow: 'var(--shadow-lg)'
            }}>
              <h2 style={{marginBottom: '20px', fontSize: '2.5rem', fontWeight: '800'}}>Ready to Make the Switch?</h2>
              <p style={{maxWidth: '800px', margin: '0 auto 30px', color: 'var(--primary-light)', fontSize: '1.2rem'}}>
                Contact our engineering team today to conduct a detailed site assessment and get a customized execution quote for your energy needs.
              </p>
              <Link to="/contact" className="btn btn-outline" style={{borderColor: 'white', color: 'var(--text-main)', background: 'white', padding: '15px 40px', fontSize: '1.2rem', fontWeight: 'bold'}}>Get a Free Quote Now</Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
};

export default Services;
