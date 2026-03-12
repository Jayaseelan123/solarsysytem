import React from 'react';
import { Link } from 'react-router-dom';
import { Settings, Truck, PenTool, BarChart, ShieldCheck, Zap, Factory, Home as HomeIcon, CheckCircle, ArrowRight } from 'lucide-react';
import { FadeIn, StaggerContainer, StaggerItem } from '../components/FadeIn';

const Home = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="hero" style={{
        backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.85)), url('/solar_hero_bg.png')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
        color: 'white',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center'
      }}>
        <div className="container hero-content" style={{textAlign: 'center', margin: '0 auto'}}>
          <FadeIn direction="up">
            <h1 className="hero-title" style={{color: 'white', textShadow: '0 8px 20px rgba(0,0,0,0.6)', letterSpacing: '-2px', fontSize: '5.5rem'}}>
              Powering Businesses with <br />
              <span style={{color: 'var(--primary-light)'}}>Reliable Solar Energy</span>
            </h1>
          </FadeIn>
          <FadeIn direction="up" delay={0.2}>
            <p className="hero-subtitle" style={{color: '#f8f9fa', textShadow: '0 4px 12px rgba(0,0,0,0.5)', fontSize: '1.4rem', maxWidth: '800px', margin: '0 auto 50px'}}>
              Turnkey Solar EPC Solutions for Industries, Businesses, and Homes
            </p>
          </FadeIn>
          <FadeIn direction="up" delay={0.4}>
            <div style={{display: 'flex', gap: '20px', justifyContent: 'center'}}>
              <Link to="/contact" className="btn btn-primary" style={{fontSize: '1.2rem', padding: '15px 35px'}}>Get Quote</Link>
              <Link to="/about" className="btn btn-outline" style={{borderColor: 'white', color: 'white', fontSize: '1.2rem', padding: '15px 35px', backdropFilter: 'blur(5px)'}}>Learn More</Link>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* What Do We Carry Out */}
      <section className="section section-grey">
        <div className="container">
          <FadeIn direction="up">
            <h2 className="section-title">What Do We Carry Out</h2>
            <p className="section-subtitle">
              We offer full solar EPC services including energy procurement, installation, commissioning, project management, turnkey execution, and operation & maintenance to maximize your solar investment.
            </p>
          </FadeIn>
          
          <StaggerContainer className="grid grid-3">
            {[
              { icon: <Settings size={40} color="var(--primary)" />, title: 'Engineering & System Design', desc: 'Custom designs using advanced software to ensure optimal yield.' },
              { icon: <Truck size={40} color="var(--primary)" />, title: 'Procurement & Supply Chain', desc: 'Sourcing tier-1 components for reliable and long-lasting systems.' },
              { icon: <PenTool size={40} color="var(--primary)" />, title: 'Installation & Commissioning', desc: 'Expert installation adhering to the highest safety standards.' },
              { icon: <BarChart size={40} color="var(--primary)" />, title: 'Project Management', desc: 'Dedicated teams ensuring timely completion and quality control.' },
              { icon: <ShieldCheck size={40} color="var(--primary)" />, title: 'Operation & Maintenance', desc: '24/7 monitoring and preventive maintenance for maximum output.' },
              { icon: <Zap size={40} color="var(--primary)" />, title: 'Turnkey Solar Solutions', desc: 'End-to-end execution from concept to grid connection.' },
            ].map((item, idx) => (
              <StaggerItem key={idx} className="card">
                <div style={{marginBottom: '20px', background: 'var(--primary-light)', width: '70px', height: '70px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{item.icon}</div>
                <h3 style={{marginBottom: '15px', fontSize: '1.3rem'}}>{item.title}</h3>
                <p style={{color: 'var(--text-muted)'}}>{item.desc}</p>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Workflow Section & 6-Step Process */}
      <section className="section">
        <div className="container">
          <FadeIn direction="up">
            <h2 className="section-title">Our 6-Step Delivery Process</h2>
            <p className="section-subtitle">
              A seamless methodology to deliver reliable and high-performance solar energy systems.
            </p>
          </FadeIn>
          
          <FadeIn direction="up" delay={0.2}>
            <div style={{
              display: 'flex', 
              justifyContent: 'space-between', 
              background: 'var(--primary-light)', 
              padding: '30px', 
              borderRadius: 'var(--border-radius)',
              marginBottom: '40px',
              overflowX: 'auto',
              boxShadow: 'var(--shadow-sm)'
            }}>
              {['Assessment', 'Design', 'Procurement', 'Installation', 'Commissioning', 'O&M'].map((step, idx) => (
                <div key={idx} style={{display: 'flex', alignItems: 'center', whiteSpace: 'nowrap'}}>
                  <div style={{
                    background: 'var(--primary)', 
                    color: 'white', 
                    width: '40px', 
                    height: '40px', 
                    borderRadius: '50%',
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center',
                    fontWeight: 'bold',
                    marginRight: '10px',
                    boxShadow: '0 4px 10px rgba(76,175,80,0.3)'
                  }}>
                    {idx + 1}
                  </div>
                  <span style={{fontWeight: '600', color: 'var(--primary-dark)'}}>{step}</span>
                  {idx < 5 && <ArrowRight style={{margin: '0 15px', color: 'var(--primary-dark)', opacity: 0.5}} />}
                </div>
              ))}
            </div>
          </FadeIn>

          <StaggerContainer className="grid grid-3">
             <StaggerItem className="card" style={{borderTop: '4px solid var(--primary)'}}>
                <h3 style={{color: 'var(--primary-dark)', marginBottom: '10px'}}>1. Assessment</h3>
                <p style={{color: 'var(--text-muted)'}}>Detailed site and energy load evaluation.</p>
             </StaggerItem>
             <StaggerItem className="card" style={{borderTop: '4px solid var(--primary)'}}>
                <h3 style={{color: 'var(--primary-dark)', marginBottom: '10px'}}>2. Design</h3>
                <p style={{color: 'var(--text-muted)'}}>Customized engineering for optimal efficiency.</p>
             </StaggerItem>
             <StaggerItem className="card" style={{borderTop: '4px solid var(--primary)'}}>
                <h3 style={{color: 'var(--primary-dark)', marginBottom: '10px'}}>3. Procurement</h3>
                <p style={{color: 'var(--text-muted)'}}>Sourcing high-quality, tier-1 solar components.</p>
             </StaggerItem>
             <StaggerItem className="card" style={{borderTop: '4px solid var(--primary)'}}>
                <h3 style={{color: 'var(--primary-dark)', marginBottom: '10px'}}>4. Installation</h3>
                <p style={{color: 'var(--text-muted)'}}>Safe and expert on-site construction.</p>
             </StaggerItem>
             <StaggerItem className="card" style={{borderTop: '4px solid var(--primary)'}}>
                <h3 style={{color: 'var(--primary-dark)', marginBottom: '10px'}}>5. Commissioning</h3>
                <p style={{color: 'var(--text-muted)'}}>Testing and grid synchronization.</p>
             </StaggerItem>
             <StaggerItem className="card" style={{borderTop: '4px solid var(--primary)'}}>
                <h3 style={{color: 'var(--primary-dark)', marginBottom: '10px'}}>6. Operation & Maintenance</h3>
                <p style={{color: 'var(--text-muted)'}}>Lifelong support and performance checks.</p>
             </StaggerItem>
          </StaggerContainer>
        </div>
      </section>

      {/* Why Choose RJ Sunsol & Solar Benefits */}
      <section className="section section-grey">
        <div className="container">
          <div className="grid" style={{gridTemplateColumns: 'minmax(300px, 1fr) minmax(300px, 1fr)', gap: '60px'}}>
            <FadeIn direction="right">
              <h2 style={{fontSize: '2.5rem', marginBottom: '30px', fontWeight: '800'}}>Why Choose RJ Sunsol Green Energy</h2>
              <ul style={{display: 'flex', flexDirection: 'column', gap: '20px'}}>
                {[
                  'End-to-End EPC Expertise',
                  'Reduced Electricity Costs',
                  'Seamless Integration with Industrial Facilities',
                  'Reliable Performance',
                  'Lifecycle-Focused Maintenance'
                ].map((item, idx) => (
                  <li key={idx} style={{display: 'flex', alignItems: 'center', gap: '15px', fontSize: '1.2rem', fontWeight: '500'}}>
                    <CheckCircle color="var(--primary)" size={28} />
                    {item}
                  </li>
                ))}
              </ul>
              <div style={{marginTop: '40px'}}>
                <Link to="/about" className="btn btn-primary">Discover Our Journey</Link>
              </div>
            </FadeIn>

            <FadeIn direction="left" className="grid" style={{gridTemplateColumns: '1fr 1fr', gap: '25px'}}>
              <div className="card" style={{background: 'linear-gradient(145deg, var(--primary-dark) 0%, var(--primary) 100%)', color: 'white', border: 'none'}}>
                <div style={{background: 'rgba(255,255,255,0.2)', width: '60px', height: '60px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '20px'}}>
                  <Factory size={30} color="white" />
                </div>
                <h3 style={{marginBottom: '20px', fontSize: '1.3rem'}}>For Businesses & Industries</h3>
                <ul style={{display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '1rem'}}>
                  <li style={{display: 'flex', gap: '8px'}}><Zap size={18} /> Lower electricity costs</li>
                  <li style={{display: 'flex', gap: '8px'}}><Zap size={18} /> Carbon footprint reduction</li>
                  <li style={{display: 'flex', gap: '8px'}}><Zap size={18} /> Faster ROI</li>
                  <li style={{display: 'flex', gap: '8px'}}><Zap size={18} /> Professional O&M support</li>
                </ul>
              </div>
              <div className="card" style={{background: 'white', border: '1px solid var(--grey-medium)'}}>
                <div style={{background: 'var(--primary-light)', width: '60px', height: '60px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '20px'}}>
                    <HomeIcon color="var(--primary-dark)" size={30} />
                </div>
                <h3 style={{marginBottom: '20px', fontSize: '1.3rem'}}>For Homes & Households</h3>
                <ul style={{display: 'flex', flexDirection: 'column', gap: '12px', color: 'var(--text-muted)', fontSize: '1rem'}}>
                  <li style={{display: 'flex', gap: '8px'}}><CheckCircle size={18} color="var(--primary)" /> Lower electricity bills</li>
                  <li style={{display: 'flex', gap: '8px'}}><CheckCircle size={18} color="var(--primary)" /> Energy independence</li>
                  <li style={{display: 'flex', gap: '8px'}}><CheckCircle size={18} color="var(--primary)" /> Durable solar systems</li>
                  <li style={{display: 'flex', gap: '8px'}}><CheckCircle size={18} color="var(--primary)" /> Eco-friendly living</li>
                </ul>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Projects Stats */}
      <section className="section section-green" style={{textAlign: 'center', padding: '100px 0'}}>
        <div className="container">
          <FadeIn direction="up">
            <h2 className="section-title">Our Impact in Numbers</h2>
          </FadeIn>
          <StaggerContainer className="grid grid-4" style={{marginTop: '50px'}}>
            {[
              { val: '113+ MW', label: 'Commissioned' },
              { val: '30+ MW', label: 'In Progress' },
              { val: '13', label: 'Projects Completed' },
              { val: '5', label: 'Regions Served' },
            ].map((stat, idx) => (
              <StaggerItem key={idx} className="card" style={{background: 'white', borderBottom: '5px solid var(--primary)'}}>
                <div style={{fontSize: '3rem', fontWeight: '900', color: 'var(--primary-dark)', marginBottom: '10px'}}>{stat.val}</div>
                <div style={{color: 'var(--text-muted)', fontWeight: '700', fontSize: '1.1rem', textTransform: 'uppercase', letterSpacing: '1px'}}>{stat.label}</div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>
      
      {/* After-Sales Support */}
      <section className="section">
        <div className="container" style={{textAlign: 'center'}}>
           <FadeIn direction="up">
             <h2 className="section-title">Dedicated After-Sales Support</h2>
             <p className="section-subtitle">We believe in long-term partnerships. Our post-installation services ensure your system runs at peak performance.</p>
           </FadeIn>
           
           <StaggerContainer className="grid grid-4">
             {[
               'Performance check-ups',
               'Preventive maintenance',
               'Quick issue resolution',
               'On-site technician support'
             ].map((item, idx) => (
               <StaggerItem key={idx} className="card" style={{display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '40px 20px'}}>
                  <div style={{background: 'var(--grey-light)', padding: '20px', borderRadius: '50%', marginBottom: '20px'}}>
                      <ShieldCheck size={40} color="var(--primary)" />
                  </div>
                  <h4 style={{fontSize: '1.2rem', fontWeight: '600'}}>{item}</h4>
               </StaggerItem>
             ))}
           </StaggerContainer>
           
           <FadeIn direction="up" delay={0.4} style={{marginTop: '50px'}}>
             <Link to="/contact" className="btn btn-primary" style={{fontSize: '1.2rem', padding: '15px 40px', borderRadius: '50px'}}>Get Support Now</Link>
           </FadeIn>
        </div>
      </section>
    </div>
  );
};

export default Home;
