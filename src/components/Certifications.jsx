import React from 'react';
import { Award, CheckCircle2, ShieldCheck } from 'lucide-react';

export default function Certifications() {
  const certifications = [
    {
      title: 'Oracle Course Certificate',
      organization: 'HCL — Issued by Guvi',
      details: 'Comprehensive certification in Oracle Database Administration, SQL Queries, relational schema design, and database operations.',
      badge: 'Certified Oracle SQL',
    },
    {
      title: 'Java Full Stack Developer Competency',
      organization: 'Verified Project & Skill Credentials',
      details: 'Validated expertise in Core Java, JDBC, Servlets, HTML5, CSS3, JavaScript (ES6+), React.js, and MVC architecture.',
      badge: 'Full Stack Java Fresher',
    },
    {
      title: 'Responsive Web & MVC Application Specialist',
      organization: 'Self-Directed & Academic Training',
      details: 'Skilled in end-to-end database-driven application development, clean coding standards, version control (Git), and debugging.',
      badge: 'MVC Web Development',
    },
  ];

  return (
    <section id="certifications" className="section-padding">
      <div className="container">
        <div className="section-subtitle">
          <Award size={15} /> // 06. Certifications & Achievements
        </div>
        <h2 className="section-title">Certifications & Key Achievements</h2>
        <p className="section-desc">
          Official industry course certifications and core technical skill achievements extracted from resume records.
        </p>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
            gap: '20px',
          }}
        >
          {certifications.map((cert, idx) => (
            <div key={idx} className="glass-card" style={{ padding: '24px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px', flexWrap: 'wrap', gap: '8px' }}>
                <div
                  style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: '8px',
                    background: 'rgba(16, 185, 129, 0.1)',
                    color: 'var(--primary-emerald)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <ShieldCheck size={20} />
                </div>
                <span className="badge badge-cyan" style={{ fontSize: '0.75rem' }}>
                  {cert.badge}
                </span>
              </div>

              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '4px', color: 'var(--text-main)', wordBreak: 'break-word' }}>
                {cert.title}
              </h3>

              <div style={{ color: 'var(--primary-emerald)', fontSize: '0.85rem', fontFamily: 'var(--font-mono)', marginBottom: '12px' }}>
                {cert.organization}
              </div>

              <p style={{ color: 'var(--text-muted)', fontSize: '0.86rem', lineHeight: 1.55 }}>
                {cert.details}
              </p>

              <div style={{ marginTop: '16px', paddingTop: '12px', borderTop: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--primary-emerald)', fontSize: '0.82rem', fontWeight: 600 }}>
                <CheckCircle2 size={15} style={{ flexShrink: 0 }} /> Resume Verified Qualification
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
