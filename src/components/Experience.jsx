import React from 'react';
import { Briefcase, CheckCircle2, Award } from 'lucide-react';

export default function Experience() {
  const experiences = [
    {
      title: 'Web Development Trainee | Self Learning Projects',
      organization: 'Self-Directed & Practical Project Training',
      period: 'Academic Training & Projects',
      highlights: [
        'Developed fully responsive web pages using HTML, CSS, and JavaScript, adhering to modern UI standards and mobile-first practices.',
        'Built mini full-stack applications following clean coding practices and Model-View-Controller (MVC) design principles.',
        'Applied debugging techniques and version control (Git) to maintain code quality, commit history, and application stability across projects.',
        'Strengthened frontend-backend integration skills through hands-on database connectivity and JDBC project development.',
      ],
    },
  ];

  return (
    <section id="experience" className="section-padding">
      <div className="container">
        <div className="section-subtitle">
          <Briefcase size={15} /> // 04. Career & Training
        </div>
        <h2 className="section-title">Academic & Trainee Experience</h2>
        <p className="section-desc">
          Practical application development experience gained through intensive hands-on self-learning projects and certified full-stack training.
        </p>

        <div style={{ maxWidth: '900px' }}>
          {/* Badge for Fresher Candidate */}
          <div
            className="glass-card"
            style={{
              padding: '20px',
              borderLeft: '4px solid var(--primary-emerald)',
              marginBottom: '24px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
              <Award size={20} style={{ color: 'var(--primary-emerald)', flexShrink: 0 }} />
              <h3 style={{ fontSize: '1.05rem', fontWeight: 700 }}>Entry-Level Java Developer / Fresher Profile</h3>
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', lineHeight: 1.55 }}>
              Equipped with solid theoretical fundamentals and practical project implementation experience. Eager to contribute clean code, quick learning, and database management capabilities to an entry-level development team.
            </p>
          </div>

          {/* Timeline Item */}
          {experiences.map((exp, idx) => (
            <div
              key={idx}
              className="glass-card"
              style={{
                position: 'relative',
                paddingLeft: '24px',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  top: '24px',
                  left: '0',
                  width: '4px',
                  bottom: '24px',
                  background: 'linear-gradient(180deg, var(--primary-emerald), var(--primary-cyan))',
                  borderRadius: '2px',
                }}
              />

              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-start', gap: '10px', marginBottom: '14px' }}>
                <div>
                  <h3 style={{ fontSize: 'clamp(1.1rem, 3.5vw, 1.25rem)', fontWeight: 700, color: 'var(--text-main)', wordBreak: 'break-word' }}>
                    {exp.title}
                  </h3>
                  <div style={{ color: 'var(--primary-cyan)', fontFamily: 'var(--font-mono)', fontSize: '0.85rem', marginTop: '2px' }}>
                    {exp.organization}
                  </div>
                </div>
                <span className="badge badge-cyan" style={{ fontSize: '0.78rem' }}>
                  {exp.period}
                </span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '16px' }}>
                {exp.highlights.map((point, pIdx) => (
                  <div key={pIdx} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                    <CheckCircle2 size={15} style={{ color: 'var(--primary-emerald)', flexShrink: 0, marginTop: '2px' }} />
                    <span style={{ color: 'var(--text-muted)', fontSize: '0.88rem', lineHeight: 1.5 }}>
                      {point}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
