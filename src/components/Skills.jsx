import React from 'react';
import { Cpu, Code, Layout, Database, Wrench, Sparkles, CheckCircle2 } from 'lucide-react';

export default function Skills() {
  const skillCategories = [
    {
      title: 'Programming Languages',
      icon: <Code size={18} style={{ color: 'var(--primary-emerald)' }} />,
      skills: [
        { name: 'Java', details: 'OOP, Collections Framework, Exception Handling, Multithreading fundamentals' },
      ],
    },
    {
      title: 'Web Technologies',
      icon: <Layout size={18} style={{ color: 'var(--primary-cyan)' }} />,
      skills: [
        { name: 'HTML5', details: 'Semantic Markup, Responsive Layouts' },
        { name: 'CSS3', details: 'Flexbox, Grid, Custom Properties, Glassmorphism' },
        { name: 'JavaScript', details: 'ES6+ Standards, DOM Manipulation, Async Logic' },
      ],
    },
    {
      title: 'Frameworks & Libraries',
      icon: <Cpu size={18} style={{ color: 'var(--primary-blue)' }} />,
      skills: [
        { name: 'React.js', details: 'Component Architecture, Hooks, State Management' },
        { name: 'Bootstrap', details: 'Responsive Utilities, Grid Layouts' },
      ],
    },
    {
      title: 'Database Management',
      icon: <Database size={18} style={{ color: '#F59E0B' }} />,
      skills: [
        { name: 'Oracle Database', details: 'SQL Queries, CRUD Operations, Database Schema Relations' },
      ],
    },
    {
      title: 'Developer Tools',
      icon: <Wrench size={18} style={{ color: '#A78BFA' }} />,
      skills: [
        { name: 'VS Code', details: 'Frontend & React Development Workspace' },
        { name: 'Eclipse IDE', details: 'Java & Web Enterprise Application Environment' },
        { name: 'Git', details: 'Version Control, Code Repositories, Debugging' },
      ],
    },
    {
      title: 'Core Competencies',
      icon: <Sparkles size={18} style={{ color: 'var(--primary-emerald)' }} />,
      skills: [
        { name: 'Problem Solving', details: 'Algorithmic thinking and logical breakdown' },
        { name: 'Communication', details: 'Clear technical documentation and teamwork' },
        { name: 'Quick Learning', details: 'Rapid adoption of new frameworks & stacks' },
      ],
    },
  ];

  return (
    <section id="skills" className="section-padding">
      <div className="container">
        <div className="section-subtitle">
          <Cpu size={15} /> // 02. Technical Expertise
        </div>
        <h2 className="section-title">Technical Skills & Competencies</h2>
        <p className="section-desc">
          Extracted directly from certified training and project experience. Focused on Java Full Stack development fundamentals.
        </p>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
            gap: '20px',
          }}
        >
          {skillCategories.map((category, index) => (
            <div key={index} className="glass-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
                <div
                  style={{
                    width: '34px',
                    height: '34px',
                    borderRadius: '8px',
                    backgroundColor: 'rgba(255, 255, 255, 0.05)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: '1px solid var(--border-color)',
                    flexShrink: 0,
                  }}
                >
                  {category.icon}
                </div>
                <h3 style={{ fontSize: '1.05rem', fontWeight: 700 }}>{category.title}</h3>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {category.skills.map((skill, sIdx) => (
                  <div
                    key={sIdx}
                    style={{
                      background: 'rgba(11, 15, 23, 0.6)',
                      border: '1px solid rgba(255, 255, 255, 0.05)',
                      borderRadius: '8px',
                      padding: '10px 12px',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', marginBottom: '4px' }}>
                      <span style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--text-main)' }}>
                        {skill.name}
                      </span>
                      <CheckCircle2 size={14} style={{ color: 'var(--primary-emerald)', flexShrink: 0 }} />
                    </div>
                    {skill.details && (
                      <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', lineHeight: 1.45 }}>
                        {skill.details}
                      </p>
                    )}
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
