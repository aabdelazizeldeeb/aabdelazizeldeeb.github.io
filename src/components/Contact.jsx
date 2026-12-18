import React, { useState } from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';

// Official-style Facebook brand icon (filled)
const FacebookIcon = ({ size = 20 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M13.5 21v-7h2.4l.4-3h-2.8V9.1c0-.9.3-1.5 1.6-1.5h1.3V4.9c-.3 0-1.1-.1-2.1-.1-2.1 0-3.6 1.3-3.6 3.7V11H8.3v3h2.4v7h2.8z" />
  </svg>
);

// Official-style LinkedIn brand icon (filled)
const LinkedinIcon = ({ size = 20 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M6.9 8.6H4V20h2.9V8.6zM5.4 7.3a1.7 1.7 0 1 0 0-3.4 1.7 1.7 0 0 0 0 3.4zM20 13.4c0-3-1.6-4.9-4.2-4.9-1.5 0-2.4.8-2.9 1.5V8.6H10V20h2.9v-5.9c0-1.3.6-2.1 1.8-2.1 1.1 0 1.7.8 1.7 2.1V20H20v-6.6z" />
  </svg>
);

// Official-style WhatsApp brand icon (filled)
const WhatsappIcon = ({ size = 20 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3zm4.4 12.6c-.2.5-1.1 1-1.5 1-.4.1-.9.2-3-.6-2.5-1-4.1-3.6-4.2-3.8-.1-.2-1-1.4-1-2.6s.6-1.8.9-2.1c.2-.2.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.4 1.8 2.2 1.2 1.1 2.3 1.5 2.6 1.6.3.1.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2.1 1c.3.2.5.3.6.4 0 .1 0 .6-.2 1.1z" />
  </svg>
);

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent('Portfolio Contact from ' + formData.name);
    const body = encodeURIComponent(formData.message + '\n\nSender Email: ' + formData.email);
    window.location.href = `mailto:A.AbdelazizEldeeb@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="section reveal">
      <div className="container">
        <h2 className="section-title text-gradient stagger-1">Get In Touch</h2>
        
        <div className="grid grid-cols-2" style={{ gap: '4rem', alignItems: 'start' }}>
          
          <div className="glass-panel stagger-2">
            <h3 style={{ fontSize: '2rem', marginBottom: '1.5rem', color: '#fff' }}>Let's work together</h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2.5rem', fontSize: '1.1rem' }}>
              Whether you need expert 3D modeling, technical office leadership, or comprehensive shop drawings, I'm ready to bring your vision to life.
            </p>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ background: 'rgba(212, 175, 55, 0.1)', padding: '1rem', borderRadius: '50%', color: 'var(--accent-gold)' }}>
                  <Mail size={24} />
                </div>
                <div>
                  <h4 style={{ color: '#fff' }}>Email</h4>
                  <p style={{ color: 'var(--text-secondary)' }}><a href="mailto:A.AbdelazizEldeeb@gmail.com">A.AbdelazizEldeeb@gmail.com</a></p>
                </div>
              </div>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ background: 'rgba(212, 175, 55, 0.1)', padding: '1rem', borderRadius: '50%', color: 'var(--accent-gold)' }}>
                  <Phone size={24} />
                </div>
                <div>
                  <h4 style={{ color: '#fff' }}>WhatsApp / Phone</h4>
                  <p style={{ color: 'var(--text-secondary)' }}><a href="tel:+201500662221">+20 150 066 2221</a></p>
                </div>
              </div>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ background: 'rgba(212, 175, 55, 0.1)', padding: '1rem', borderRadius: '50%', color: 'var(--accent-gold)' }}>
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 style={{ color: '#fff' }}>Location</h4>
                  <p style={{ color: 'var(--text-secondary)' }}>Sadat City, Menoufia, Egypt</p>
                </div>
              </div>
            </div>
            
            <div style={{ display: 'flex', gap: '1.25rem', marginTop: '3rem', justifyContent: 'center' }}>
              <a href="https://wa.me/201500662221" target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp" title="WhatsApp" style={{ background: 'rgba(255,255,255,0.05)', width: '56px', height: '56px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50%', color: '#fff', transition: 'all 0.3s ease' }} onMouseOver={e => e.currentTarget.style.background = '#25D366'} onMouseOut={e => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}>
                <WhatsappIcon size={26} />
              </a>
              <a href="https://www.linkedin.com/in/aabdelazizeldeeb/" target="_blank" rel="noreferrer" aria-label="Ahmed Abdelaziz on LinkedIn" title="LinkedIn" style={{ background: 'rgba(255,255,255,0.05)', width: '56px', height: '56px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50%', color: '#fff', transition: 'all 0.3s ease' }} onMouseOver={e => e.currentTarget.style.background = '#0A66C2'} onMouseOut={e => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}>
                <LinkedinIcon size={26} />
              </a>
              <a href="https://facebook.com/a.abdelazizeldeeb/" target="_blank" rel="noreferrer" aria-label="Ahmed Abdelaziz on Facebook" title="Facebook" style={{ background: 'rgba(255,255,255,0.05)', width: '56px', height: '56px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50%', color: '#fff', transition: 'all 0.3s ease' }} onMouseOver={e => e.currentTarget.style.background = '#1877F2'} onMouseOut={e => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}>
                <FacebookIcon size={26} />
              </a>
            </div>
          </div>
          
          <form className="glass-panel stagger-3" onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: '#fff' }}>Send a Message</h3>

            <div>
              <label htmlFor="contact-name" style={{ display: 'block', marginBottom: '0.5rem', color: '#fff' }}>Your Name</label>
              <input id="contact-name" type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Your Name" autoComplete="name" required style={{ width: "100%", padding: "1rem", background: "rgba(0,0,0,0.3)", border: "1px solid var(--glass-border)", borderRadius: "8px", color: "#fff" }} />
            </div>
            <div>
              <label htmlFor="contact-email" style={{ display: 'block', marginBottom: '0.5rem', color: '#fff' }}>Your Email</label>
              <input id="contact-email" type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Your Email" autoComplete="email" required style={{ width: "100%", padding: "1rem", background: "rgba(0,0,0,0.3)", border: "1px solid var(--glass-border)", borderRadius: "8px", color: "#fff" }} />
            </div>
            <div>
              <label htmlFor="contact-message" style={{ display: 'block', marginBottom: '0.5rem', color: '#fff' }}>Message</label>
              <textarea id="contact-message" name="message" value={formData.message} onChange={handleChange} placeholder="Message" rows="5" required style={{ width: "100%", padding: "1rem", background: "rgba(0,0,0,0.3)", border: "1px solid var(--glass-border)", borderRadius: "8px", color: "#fff", resize: "vertical" }}></textarea>
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
              Send Message
            </button>
          </form>
          
        </div>
      </div>
    </section>
  );
};

export default Contact;
