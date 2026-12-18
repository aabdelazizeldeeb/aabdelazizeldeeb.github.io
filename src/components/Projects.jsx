import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Briefcase, X } from 'lucide-react';
import { projects } from '../data/portfolioData';

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);


  useEffect(() => {
    if (!selectedProject) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setSelectedProject(null);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedProject]);

  const metaItems = selectedProject
    ? [
        ['Sector', selectedProject.sector],
        ['Location', selectedProject.location],
        ['Year', selectedProject.year],
        ['Scope', selectedProject.scope],
      ].filter(([, value]) => value)
    : [];

  return (
    <section id="projects" className="section reveal" style={{ overflow: 'hidden' }}>
      <div className="container" style={{ marginBottom: '3rem' }}>
        <h2 className="section-title text-gradient stagger-1">Key Projects Portfolio</h2>
        <p className="stagger-2" style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', textAlign: 'center' }}>
          Selected electrical busbar projects across aviation, industrial, commercial, and hospitality sectors. Select a project to view my role and deliverables.
        </p>
      </div>

      <div className="container projects-grid">
          {projects.map((project, index) => {
            return (
              <div
                key={project.title + index}
                role="button"
                tabIndex={0}
                aria-label={`View details for ${project.title}`}
                className="glass-panel project-card"
                onClick={() => setSelectedProject(project)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    setSelectedProject(project);
                  }
                }}
                style={{
                  padding: 0,
                  overflow: 'hidden',
                  display: 'flex',
                  flexDirection: 'column',
                  width: '100%',
                  cursor: 'pointer',
                  transition: 'transform 0.3s ease'
                }}
              >
                <div style={{ height: '200px', width: '100%', overflow: 'hidden', position: 'relative' }}>
                  <img
                    src={project.img}
                    alt={project.title}
                    loading="lazy"
                    decoding="async"
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                  <div style={{
                    position: 'absolute', top: '1rem', right: '1rem',
                    background: 'var(--accent-gold)', color: '#000',
                    padding: '0.4rem', borderRadius: '50%'
                  }}>
                    <Briefcase size={16} />
                  </div>
                </div>

                <div style={{ padding: '1.5rem', flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                  <h3 style={{ fontSize: '1.2rem', marginBottom: '0.8rem', color: '#fff' }}>{project.title}</h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1.5rem', flexGrow: 1 }}>{project.desc}</p>

                  <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
                    {project.tags.map(tag => (
                      <span key={tag} style={{
                        fontSize: '0.75rem',
                        padding: '0.3rem 0.8rem',
                        background: 'rgba(212, 175, 55, 0.1)',
                        color: 'var(--accent-gold)',
                        borderRadius: '20px',
                        whiteSpace: 'nowrap'
                      }}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
      </div>

      {selectedProject && createPortal(
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedProject.title} project details`}
          onClick={() => setSelectedProject(null)}
          style={{
            position: 'fixed', inset: 0, zIndex: 999999,
            background: 'rgba(0,0,0,0.92)', backdropFilter: 'blur(10px)',
            display: 'flex', justifyContent: 'center', alignItems: 'center',
            padding: '1rem', overflowY: 'auto'
          }}
        >
          <article
            className="glass-panel"
            onClick={(event) => event.stopPropagation()}
            style={{
              position: 'relative', width: 'min(920px, 100%)', maxHeight: '92vh',
              overflowY: 'auto', padding: 0, background: 'rgba(10,10,14,0.98)'
            }}
          >
            <button
              type="button"
              aria-label="Close project details"
              autoFocus
              onClick={() => setSelectedProject(null)}
              style={{
                position: 'absolute', top: '1rem', right: '1rem', zIndex: 2,
                width: '44px', height: '44px', borderRadius: '50%',
                border: '1px solid var(--glass-border)', background: 'rgba(0,0,0,0.72)',
                color: '#fff', cursor: 'pointer', display: 'flex',
                alignItems: 'center', justifyContent: 'center'
              }}
            >
              <X size={22} />
            </button>

            <img
              src={selectedProject.img}
              alt={selectedProject.title}
              style={{ width: '100%', maxHeight: '420px', objectFit: 'cover', display: 'block' }}
            />

            <div style={{ padding: '2rem' }}>
              <h3 style={{ fontSize: '2rem', color: '#fff', marginBottom: '0.75rem', paddingRight: '3rem' }}>
                {selectedProject.title}
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', lineHeight: 1.7, marginBottom: '1.5rem' }}>
                {selectedProject.desc}
              </p>

              {metaItems.length > 0 && (
                <dl style={{
                  display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
                  gap: '1rem', marginBottom: '1.5rem'
                }}>
                  {metaItems.map(([label, value]) => (
                    <div key={label} style={{ background: 'rgba(255,255,255,0.04)', borderRadius: '12px', padding: '1rem' }}>
                      <dt style={{ color: 'var(--accent-gold)', fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.35rem' }}>
                        {label}
                      </dt>
                      <dd style={{ color: '#fff' }}>{value}</dd>
                    </div>
                  ))}
                </dl>
              )}

              <h4 style={{ color: 'var(--accent-gold)', fontSize: '1.1rem', marginBottom: '0.5rem' }}>My Role</h4>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: '1.5rem' }}>
                {selectedProject.role}
              </p>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginBottom: '1.5rem' }}>
                <div>
                  <h4 style={{ color: 'var(--accent-gold)', fontSize: '1.1rem', marginBottom: '0.75rem' }}>Deliverables</h4>
                  <ul style={{ color: 'var(--text-secondary)', lineHeight: 1.8, paddingLeft: '1.2rem' }}>
                    {selectedProject.deliverables.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </div>
                <div>
                  <h4 style={{ color: 'var(--accent-gold)', fontSize: '1.1rem', marginBottom: '0.75rem' }}>Highlights</h4>
                  <ul style={{ color: 'var(--text-secondary)', lineHeight: 1.8, paddingLeft: '1.2rem' }}>
                    {selectedProject.highlights.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                {selectedProject.tags.map(tag => (
                  <span key={tag} style={{
                    fontSize: '0.8rem', padding: '0.35rem 0.85rem',
                    background: 'rgba(212, 175, 55, 0.1)', color: 'var(--accent-gold)',
                    borderRadius: '20px'
                  }}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </article>
        </div>,
        document.body
      )}
      <style>{`
        .projects-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2rem;
        }
        @media (max-width: 1024px) {
          .projects-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 640px) {
          .projects-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>
  );
};

export default Projects;
