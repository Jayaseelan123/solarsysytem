import React, { useState } from 'react';
import { Mail, Phone, MapPin, CheckCircle } from 'lucide-react';
import { FadeIn, StaggerContainer, StaggerItem } from '../components/FadeIn';

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1500);
  };

  return (
    <div>
      <div className="page-header" style={{
        backgroundImage: `linear-gradient(rgba(0,0,0,0.75), rgba(0,0,0,0.85)), url('/solar_contact_bg.png')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
        color: 'white'
      }}>
        <FadeIn direction="up">
          <h1 className="page-title" style={{color: 'white'}}>Get In Touch</h1>
          <p className="section-subtitle" style={{color: '#e2e8f0'}}>Request a quote or reach out for technical assistance.</p>
        </FadeIn>
      </div>

      <section className="section">
        <div className="container">
          <div className="grid" style={{gridTemplateColumns: 'minmax(300px, 1fr) minmax(300px, 2fr)', gap: '40px'}}>
            
            <FadeIn direction="right" className="card" style={{background: 'var(--primary-dark)', color: 'white', border: 'none'}}>
              <h2 style={{fontSize: '2rem', margin: '0 0 20px', color: 'white', fontWeight: '800'}}>Contact Details</h2>
              <p style={{color: 'rgba(255,255,255,0.9)', marginBottom: '40px', lineHeight: '1.8', fontSize: '1.05rem'}}>
                Our technical team usually responds within 24 hours. Connect with us on WhatsApp or drop us an email for immediate EPC quotation.
              </p>

              <StaggerContainer style={{display: 'flex', flexDirection: 'column', gap: '40px'}}>
                <StaggerItem style={{display: 'flex', gap: '20px', alignItems: 'flex-start'}}>
                  <div style={{background: 'rgba(255,255,255,0.2)', padding: '15px', borderRadius: '50%', flexShrink: 0}}>
                    <Phone size={28} color="white" />
                  </div>
                  <div>
                    <h3 style={{fontSize: '1.2rem', marginBottom: '8px', color: 'white'}}>WhatsApp Business</h3>
                    <p style={{color: 'rgba(255,255,255,0.9)', fontSize: '1.1rem'}}>+91 123456789</p>
                  </div>
                </StaggerItem>
                
                <StaggerItem style={{display: 'flex', gap: '20px', alignItems: 'flex-start'}}>
                  <div style={{background: 'rgba(255,255,255,0.2)', padding: '15px', borderRadius: '50%', flexShrink: 0}}>
                    <Mail size={28} color="white" />
                  </div>
                  <div>
                    <h3 style={{fontSize: '1.2rem', marginBottom: '8px', color: 'white'}}>Email Address</h3>
                    <p style={{color: 'rgba(255,255,255,0.9)', fontSize: '1.1rem'}}>service@rjsunsol.in</p>
                  </div>
                </StaggerItem>

                <StaggerItem style={{display: 'flex', gap: '20px', alignItems: 'flex-start'}}>
                  <div style={{background: 'rgba(255,255,255,0.2)', padding: '15px', borderRadius: '50%', flexShrink: 0}}>
                    <MapPin size={28} color="white" />
                  </div>
                  <div>
                    <h3 style={{fontSize: '1.2rem', marginBottom: '8px', color: 'white'}}>Office Location</h3>
                    <p style={{color: 'rgba(255,255,255,0.9)', fontSize: '1.1rem'}}>123 Industrial Park, Solar City, India</p>
                  </div>
                </StaggerItem>
              </StaggerContainer>
            </FadeIn>

            <FadeIn direction="left" className="card" style={{padding: '50px'}}>
              {submitted ? (
                <div style={{textAlign: 'center', padding: '60px 20px', display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
                  <CheckCircle size={80} color="var(--primary)" style={{marginBottom: '25px'}} />
                  <h2 style={{fontSize: '2.5rem', marginBottom: '15px', color: 'var(--primary-dark)'}}>Message Sent!</h2>
                  <p style={{fontSize: '1.2rem', color: 'var(--text-muted)'}}>Thank you for reaching out to RJ Sunsol Green Energy. Our engineering team will contact you shortly.</p>
                  <button onClick={() => setSubmitted(false)} className="btn btn-outline" style={{marginTop: '30px'}}>Send Another Message</button>
                </div>
              ) : (
                <>
                  <h2 style={{fontSize: '2.5rem', marginBottom: '30px', fontWeight: '800'}}>Send Us a Message</h2>
                  <form onSubmit={handleSubmit}>
                    <div className="grid" style={{gridTemplateColumns: '1fr 1fr', gap: '25px'}}>
                      <div style={{display: 'flex', flexDirection: 'column', gap: '10px'}}>
                        <label style={{fontWeight: '700', color: 'var(--text-main)'}}>Business Name *</label>
                        <input type="text" placeholder="Your Business Name" style={{padding: '16px', borderRadius: '8px', border: '2px solid var(--grey-medium)', fontSize: '1rem', background: 'var(--grey-light)', outlineOffset: '2px', outlineColor: 'var(--primary)'}} required />
                      </div>
                      <div style={{display: 'flex', flexDirection: 'column', gap: '10px'}}>
                        <label style={{fontWeight: '700', color: 'var(--text-main)'}}>Business Email *</label>
                        <input type="email" placeholder="example@business.com" style={{padding: '16px', borderRadius: '8px', border: '2px solid var(--grey-medium)', fontSize: '1rem', background: 'var(--grey-light)', outlineOffset: '2px', outlineColor: 'var(--primary)'}} required />
                      </div>
                      <div style={{display: 'flex', flexDirection: 'column', gap: '10px', gridColumn: 'span 2'}}>
                        <label style={{fontWeight: '700', color: 'var(--text-main)'}}>Business Address *</label>
                        <input type="text" placeholder="Full Business Address" style={{padding: '16px', borderRadius: '8px', border: '2px solid var(--grey-medium)', fontSize: '1rem', background: 'var(--grey-light)', outlineOffset: '2px', outlineColor: 'var(--primary)'}} required />
                      </div>
                      <div style={{display: 'flex', flexDirection: 'column', gap: '10px', gridColumn: 'span 2'}}>
                        <label style={{fontWeight: '700', color: 'var(--text-main)'}}>Contact Number *</label>
                        <input type="tel" placeholder="+91 XXXXXXXXXX" style={{padding: '16px', borderRadius: '8px', border: '2px solid var(--grey-medium)', fontSize: '1rem', background: 'var(--grey-light)', outlineOffset: '2px', outlineColor: 'var(--primary)'}} required />
                      </div>
                      <div style={{display: 'flex', flexDirection: 'column', gap: '10px', gridColumn: 'span 2'}}>
                        <label style={{fontWeight: '700', color: 'var(--text-main)'}}>Message (Optional)</label>
                        <textarea rows={6} placeholder="How can we help you?" style={{padding: '16px', borderRadius: '8px', border: '2px solid var(--grey-medium)', resize: 'vertical', fontSize: '1rem', background: 'var(--grey-light)', outlineOffset: '2px', outlineColor: 'var(--primary)'}}></textarea>
                      </div>
                    </div>
                    <button type="submit" className="btn btn-primary" style={{marginTop: '40px', width: '100%', fontSize: '1.2rem', padding: '18px', fontWeight: 'bold'}} disabled={loading}>
                      {loading ? 'Submitting...' : 'Request EPC Quote'}
                    </button>
                  </form>
                </>
              )}
            </FadeIn>

          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
