import React from 'react';
import { GraduationCap, Calendar, MapPin, Award, BookOpen } from 'lucide-react';

export default function Education() {
  const educationList = [
    {
      degree: 'MCA — Master of Computer Application',
      institution: 'Dr. Lankapalli Bullayya College',
      location: 'Visakhapatnam, Andhra Pradesh',
      period: '2023 – 2025',
      cgpa: '8.62 / 10.0',
      details: 'Specialized in Computer Applications, Advanced Java, Database Management Systems, Software Engineering, and Web Technologies.',
    },
    {
      degree: 'B.Sc — MSCS (Bachelor of Science)',
      institution: 'Samhitha Degree College',
      location: 'Rajahmundry, Andhra Pradesh',
      period: '2019 – 2022',
      cgpa: '9.24 / 10.0',
      details: 'Mathematics, Statistics, Computer Science core curriculum. Strong quantitative and logical reasoning foundation.',
    },
  ];

  return (
    <section id="education" className="section-padding" style={{ backgroundColor: 'rgba(19, 27, 46, 0.4)' }}>
      <div className="container">
        <div className="section-subtitle">
          <GraduationCap size={15} /> // 05. Academic Qualifications
        </div>
        <h2 className="section-title">Education Background</h2>
        <p className="section-desc">
          Formal academic training in Master of Computer Application and Bachelor of Science (Computer Science).
        </p>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
            gap: '20px',
          }}
        >
          {educationList.map((edu, idx) => (
            <div key={idx} className="glass-card" style={{ padding: '24px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px', flexWrap: 'wrap', gap: '8px' }}>
                <div
                  style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: '8px',
                    background: 'rgba(6, 182, 212, 0.1)',
                    color: 'var(--primary-cyan)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <BookOpen size={20} />
                </div>
                <span className="badge badge-cyan" style={{ fontSize: '0.78rem' }}>
                  <Calendar size={12} /> {edu.period}
                </span>
              </div>

              <h3 style={{ fontSize: '1.15rem', fontWeight: 800, marginBottom: '4px', color: 'var(--text-main)', wordBreak: 'break-word' }}>
                {edu.degree}
              </h3>

              <div style={{ color: 'var(--primary-emerald)', fontWeight: 600, fontSize: '0.92rem', marginBottom: '6px' }}>
                {edu.institution}
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-subtle)', fontSize: '0.82rem', marginBottom: '14px' }}>
                <MapPin size={13} style={{ flexShrink: 0 }} /> {edu.location}
              </div>

              <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', lineHeight: 1.55, marginBottom: '18px' }}>
                {edu.details}
              </p>

              {/* CGPA Score Highlight */}
              <div
                style={{
                  background: 'rgba(16, 185, 129, 0.08)',
                  border: '1px solid rgba(16, 185, 129, 0.2)',
                  borderRadius: 'var(--radius-sm)',
                  padding: '10px 14px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '8px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Award size={16} style={{ color: 'var(--primary-emerald)', flexShrink: 0 }} />
                  <span style={{ fontSize: '0.84rem', fontWeight: 600, color: 'var(--text-main)' }}>CGPA Score</span>
                </div>
                <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: '1rem', color: 'var(--primary-emerald)' }}>
                  {edu.cgpa}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
