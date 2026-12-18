import React from 'react';

const jobs = [
  {
    when: 'Aug 2021 – Present',
    title: 'Senior Technical Office & Design Specialist | Acting Team Leader',
    place: 'Power Busbar for Electrical Industries',
    current: true,
    points: [
      'Lead and mentor a team of engineers, reviewing technical and production drawings, assigning tasks, and ensuring adherence to project deadlines and quality standards.',
      'Directed the complete technical project lifecycle, from preliminary 2D/3D design and shop drawings through production coordination and final dispatch review.',
      'Developed advanced dynamic computational models in Excel to automate comprehensive engineering and fabrication calculations, reducing overall calculation time by 70%.',
      'Design busbar systems in line with applicable IEC standards, covering routing, enclosure protection requirements, and resolution of site discrepancies.',
      'Optimized raw material utilization and CNC routing layouts for copper and aluminum fabrication, reducing fabrication scrap and material waste by 20%.',
      'Approved realistic 3D visual content and technical product catalogs using 3ds Max.',
    ],
  },
  {
    when: 'March 2020 – July 2021',
    title: 'Military Service',
    place: 'Egyptian Armed Forces',
    points: [],
  },
  {
    when: 'Dec 2018 – Feb 2020',
    title: 'Accountant & Data Analyst',
    place: 'Rihana for Agriculture Investment',
    points: [
      'Analyzed financial data and prepared management reports using advanced Excel functions and data analysis techniques.',
      'Structured and consolidated complex multi-file datasets, performing extensive data cleaning to improve data accuracy and consistency.',
    ],
  },
];

const Resume = () => {
  return (
    <section id="resume" className="section reveal" style={{ background: 'rgba(255,255,255,0.01)' }}>
      <div className="container">
        <h2 className="section-title text-gradient stagger-1">My Resume</h2>
        <p className="stagger-2" style={{ textAlign: 'center', color: 'var(--text-secondary)', marginBottom: '4rem' }}>
          A summary of my professional journey, skills, and educational background.
        </p>

        {/* Experience timeline */}
        <div className="timeline stagger-3">
          {jobs.map((job) => (
            <div className="timeline-item" key={job.title}>
              <div className="timeline-when">{job.when}</div>
              <div className={`glass-panel timeline-card${job.current ? ' current' : ''}`}>
                <h3>{job.title}</h3>
                <p className="timeline-place">{job.place}</p>
                {job.points.length > 0 && (
                  <ul>
                    {job.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Education & Languages */}
        <div className="glass-panel stagger-3" style={{ padding: '2rem', marginTop: '3rem' }}>
          <h3 style={{ fontSize: '1.5rem', color: 'var(--accent-gold)', marginBottom: '1.5rem' }}>
            Education & Languages
          </h3>
          <div style={{ marginBottom: '1.5rem' }}>
            <h4 style={{ fontSize: '1.2rem', color: '#fff' }}>Bachelor of Law</h4>
            <p style={{ color: 'var(--text-secondary)' }}>Sadat City University | 2015 – 2019</p>
          </div>
          <ul style={{ color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <li><strong style={{ color: '#fff' }}>Arabic:</strong> Native</li>
            <li><strong style={{ color: '#fff' }}>English:</strong> Very Good</li>
            <li><strong style={{ color: '#fff' }}>French:</strong> Familiar</li>
          </ul>
        </div>
      </div>

      <style>{`
        .timeline { position: relative; display: flex; flex-direction: column; gap: 2rem; }
        .timeline::before {
          content: ''; position: absolute; top: 8px; bottom: 8px; left: 219px; width: 2px;
          background: linear-gradient(var(--accent-gold), rgba(212,175,55,0.12));
        }
        .timeline-item { position: relative; display: grid; grid-template-columns: 190px 1fr; gap: 60px; }
        .timeline-item::before {
          content: ''; position: absolute; left: 212px; top: 34px; width: 16px; height: 16px;
          border-radius: 50%; background: var(--accent-gold);
          box-shadow: 0 0 0 6px rgba(212,175,55,0.16);
        }
        .timeline-item:first-child::before {
          animation: timelinePulse 1.8s ease-in-out infinite;
        }
        @keyframes timelinePulse {
          0%, 100% {
            opacity: 1;
            box-shadow: 0 0 0 6px rgba(212,175,55,0.28), 0 0 18px rgba(212,175,55,0.9);
          }
          50% {
            opacity: 0.35;
            box-shadow: 0 0 0 2px rgba(212,175,55,0.08), 0 0 2px rgba(212,175,55,0.2);
          }
        }
        .timeline-when {
          color: var(--accent-gold); font-size: 0.85rem; font-weight: 600;
          letter-spacing: 0.12em; text-transform: uppercase; padding-top: 2rem; text-align: right;
        }
        .timeline-card { padding: 2rem; }
        .timeline-card.current {
          border: 1px solid var(--accent-gold);
          background: rgba(212, 175, 55, 0.05);
        }
        .timeline-card h3 { font-size: 1.6rem; color: #fff; margin-bottom: 0.5rem; }
        .timeline-card.current h3 { font-size: 1.8rem; }
        .timeline-place { color: var(--accent-gold); font-weight: 500; margin-bottom: 1rem; }
        .timeline-card ul {
          display: flex; flex-direction: column; gap: 1rem;
          color: var(--text-secondary); padding-left: 1rem; list-style-type: circle;
        }
        @media (max-width: 768px) {
          .timeline::before { left: 7px; }
          .timeline-item { grid-template-columns: 1fr; gap: 0.75rem; padding-left: 2rem; }
          .timeline-item::before { left: 0; top: 6px; }
          .timeline-when { text-align: left; padding-top: 0; }
        }
      `}</style>
    </section>
  );
};

export default Resume;
