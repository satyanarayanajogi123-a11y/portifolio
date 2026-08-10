import React from 'react';
import { User, Target, Globe2, Code2, CheckCircle } from 'lucide-react';

export default function About() {
  const competencies = [
    { title: 'Problem Solving', desc: 'Strong analytical skills for algorithmic logic & database query optimization.' },
    { title: 'MVC Architecture', desc: 'Building full-stack applications following clean separation of concerns.' },
    { title: 'Communication', desc: 'Clear interpersonal skills in both professional English and native Telugu.' },
    { title: 'Quick Learning', desc: 'Fast adaptation to modern web frameworks, developer tools, and technologies.' },
  ];

  return (
    <section id="about" className="section-padding" style={{ backgroundColor: 'rgba(19, 27, 46, 0.4)' }}>
      <div className="container">
        <div className="section-subtitle">
          <User size={15} /> // 01. About Me
        </div>
        <h2 className="section-title">Driven Java Full Stack Developer</h2>
        <p className="section-desc">
          Combining solid backend fundamentals with modern frontend web practices to engineer reliable, user-focused software.
        </p>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
            gap: '20px',
            marginBottom: '32px',
          }}
        >
          {/* Main Professional Summary Card */}
          <div className="glass-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
              <div
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '8px',
                  background: 'rgba(16, 185, 129, 0.1)',
                  color: 'var(--primary-emerald)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <Code2 size={20} />
              </div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Professional Summary</h3>
            </div>
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.65, fontSize: '0.92rem' }}>
              Java Full Stack Developer with a strong foundation in <strong style={{ color: 'var(--text-main)' }}>JDBC, Servlets, and Object-Oriented Programming</strong>, along with hands-on experience in building responsive web applications using <strong style={{ color: 'var(--text-main)' }}>React.js, HTML5, CSS3, and JavaScript</strong>.
            </p>
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.65, fontSize: '0.92rem', marginTop: '10px' }}>
              Developed an AI-based energy monitoring system for electricity theft detection using embedded systems and anomaly detection techniques. Skilled in database management using Oracle SQL.
            </p>
          </div>

          {/* Career Objective Card */}
          <div className="glass-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
              <div
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '8px',
                  background: 'rgba(6, 182, 212, 0.1)',
                  color: 'var(--primary-cyan)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <Target size={20} />
              </div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Career Objective</h3>
            </div>
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.65, fontSize: '0.92rem' }}>
              Seeking an entry-level software engineering role to apply and grow technical expertise in full-stack Java development, software design, and database administration within a progressive software organization.
            </p>

            {/* Languages Badge Grid */}
            <div style={{ marginTop: '20px', paddingTop: '14px', borderTop: '1px solid var(--border-color)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '10px', color: 'var(--text-main)', fontSize: '0.85rem', fontWeight: 600 }}>
                <Globe2 size={15} style={{ color: 'var(--primary-cyan)', flexShrink: 0 }} /> Languages Spoken
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                <span className="badge badge-cyan" style={{ padding: '5px 10px' }}>
                  English (Professional)
                </span>
                <span className="badge" style={{ padding: '5px 10px' }}>
                  Telugu (Native)
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Core Competencies Grid */}
        <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '16px', marginTop: '32px' }}>
          Core Competencies & Strengths
        </h3>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))',
            gap: '16px',
          }}
        >
          {competencies.map((comp, idx) => (
            <div key={idx} className="glass-card" style={{ padding: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                <CheckCircle size={16} style={{ color: 'var(--primary-emerald)', flexShrink: 0 }} />
                <h4 style={{ fontSize: '0.95rem', fontWeight: 600 }}>{comp.title}</h4>
              </div>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.84rem', lineHeight: 1.5 }}>
                {comp.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
