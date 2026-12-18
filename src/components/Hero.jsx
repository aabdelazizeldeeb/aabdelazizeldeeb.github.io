import React from 'react';
import Scene3D from './Scene3D';

import profilePic from '../assets/Images/HeroPortraitTransparentV2.webp';
import cvFile from '../assets/PDF/Ahmed_Abdelaziz_CV.pdf';

const Hero = () => {
  return (
    <section id="home" className="section" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', paddingTop: '100px', position: 'relative' }}>
      <Scene3D />
      <div className="container grid grid-cols-2" style={{ alignItems: 'center', position: 'relative', zIndex: 1 }}>
        <div className="animate-fade-in">
          <h1 className="stagger-1" style={{ fontSize: 'clamp(3rem, 5vw, 5rem)', marginBottom: '0.5rem', lineHeight: '1.1', fontWeight: 800 }}>
            Ahmed <br/> <span className="text-gradient-gold">Abdelaziz</span>
          </h1>
          <h2 className="stagger-2" style={{
            fontSize: '1.2rem',
            color: 'var(--accent-gold)',
            marginBottom: '2rem',
            fontWeight: 500,
            letterSpacing: '2px',
            textTransform: 'uppercase'
          }}>
            Senior Technical Office & Design Specialist | Acting Team Leader
          </h2>
          <p className="stagger-3" style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', marginBottom: '2.5rem', maxWidth: '550px' }}>
            Over 5 years of specialized experience in electrical busbar manufacturing and power distribution systems. Expert in bridging technical 2D/3D design with automated production operations.
          </p>
            <div className="stagger-4" style={{ display: 'flex', gap: '1rem', marginTop: '2.5rem', flexWrap: 'wrap' }}>
              <a href={cvFile} download="Ahmed_Abdelaziz_CV.pdf" className="btn btn-primary">Download CV</a>
              <a href="#projects" className="btn btn-secondary">View Projects</a>
              <a href="#contact" className="btn btn-secondary">Contact Me</a>
            </div>
        </div>

        <div className="animate-fade-in delay-200" style={{ position: 'relative', display: 'flex', justifyContent: 'center' }}>
          <div style={{
            position: 'absolute',
            width: '230px',
            height: '230px',
            background: 'rgba(212, 175, 55, 0.16)',
            filter: 'blur(80px)',
            borderRadius: '50%',
            zIndex: 0
          }}></div>
          <div style={{
            width: '100%',
            maxWidth: '430px',
            position: 'relative',
            zIndex: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
             <img
                src={profilePic}
                alt="Ahmed Abdelaziz Eldeeb"
                style={{
                  width: '100%',
                  height: 'auto',
                  maxHeight: '72vh',
                  objectFit: 'contain',
                }}
             />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
