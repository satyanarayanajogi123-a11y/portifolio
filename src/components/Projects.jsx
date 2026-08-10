import React from 'react';
import { FolderGit2, Database, ShieldCheck, Zap, Sparkles, CheckCircle2 } from 'lucide-react';

export default function Projects() {
  const projects = [
    {
      id: 'employee-mgmt',
      title: 'Development Employee Management System',
      featured: true,
      category: 'Full-Stack Java Enterprise Application',
      description:
        'A comprehensive employee data management system built using Core Java and Object-Oriented Principles following MVC Architecture. Handles robust CRUD operations and integrates with Oracle Database via JDBC.',
      problemStatement:
        'Organizations require secure, structured, and efficient record management for employee profiles, department allocations, and CRUD operations without data redundancy.',
      technologies: ['Core Java', 'JDBC', 'Oracle Database', 'SQL Queries', 'CRUD Operations', 'MVC Architecture'],
      role: 'Java Developer & Database Integrator',
      keyFeatures: [
        'Implemented MVC (Model-View-Controller) architecture for clean layer separation',
        'Configured JDBC drivers for secure connection to Oracle Database',
        'Wrote optimized SQL queries for Create, Read, Update, and Delete operations',
        'Implemented robust Java Exception Handling to prevent database connection failures',
      ],
      icon: <Database size={22} style={{ color: 'var(--primary-emerald)' }} />,
    },
    {
      id: 'student-reg',
      title: 'Developing Student Registration & Login System',
      featured: false,
      category: 'Database-Driven Web Application',
      description:
        'A web portal providing interactive student onboarding, registration form processing, and authenticated login system backed by Oracle Database.',
      problemStatement:
        'Educational institutions need a user-friendly frontend interface paired with a reliable database backend to capture student details and verify login credentials.',
      technologies: ['HTML', 'CSS', 'Java', 'Oracle Database', 'Web Standards'],
      role: 'Web Developer',
      keyFeatures: [
        'Designed responsive user registration and login user interface using HTML & CSS',
        'Integrated frontend form data validation with backend Java processing',
        'Created relational Oracle database tables for student profiles and login authentication',
        'Ensured clean frontend-backend integration following modern web standards',
      ],
      icon: <ShieldCheck size={22} style={{ color: 'var(--primary-cyan)' }} />,
    },
    {
      id: 'energy-monitoring',
      title: 'AI-Based Energy Monitoring System for Electricity Theft Detection',
      featured: false,
      category: 'AI & Embedded Systems Project',
      description:
        'Innovative energy monitoring system designed for electricity theft detection using embedded hardware sensors and anomaly detection techniques.',
      problemStatement:
        'Power utility providers suffer major financial losses due to unmonitored line tapping and power theft across distribution grids.',
      technologies: ['AI / Anomaly Detection', 'Embedded Systems', 'Data Analysis', 'Python Concepts'],
      role: 'Project Developer',
      keyFeatures: [
        'Applied anomaly detection techniques to identify irregular power load consumption patterns',
        'Utilized embedded system sensors for real-time electrical data monitoring',
        'Demonstrated practical problem-solving in smart grid electricity theft prevention',
      ],
      icon: <Zap size={22} style={{ color: '#F59E0B' }} />,
    },
  ];

  return (
    <section id="projects" className="section-padding" style={{ backgroundColor: 'rgba(19, 27, 46, 0.4)' }}>
      <div className="container">
        <div className="section-subtitle">
          <FolderGit2 size={15} /> // 03. Software Showcase
        </div>
        <h2 className="section-title">Featured Development Projects</h2>
        <p className="section-desc">
          Real-world applications built during training and academic coursework, highlighting Core Java, Oracle SQL, MVC Architecture, and Web Development.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {projects.map((project) => (
            <div
              key={project.id}
              className="glass-card"
              style={{
                border: project.featured ? '1px solid var(--border-highlight)' : '1px solid var(--border-color)',
                boxShadow: project.featured ? 'var(--shadow-glow)' : 'var(--shadow-sm)',
              }}
            >
              {/* Card Top Banner */}
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'flex-start',
                  justifyContent: 'space-between',
                  gap: '12px',
                  marginBottom: '14px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <div
                    style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '10px',
                      background: 'rgba(16, 185, 129, 0.1)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    {project.icon}
                  </div>
                  <div>
                    <span className="mono-tag" style={{ fontSize: '0.75rem' }}>{project.category}</span>
                    <h3 style={{ fontSize: 'clamp(1.15rem, 3.5vw, 1.35rem)', fontWeight: 800, marginTop: '2px', wordBreak: 'break-word' }}>
                      {project.title}
                    </h3>
                  </div>
                </div>

                {project.featured && (
                  <span className="badge" style={{ padding: '4px 10px', fontSize: '0.78rem' }}>
                    <Sparkles size={13} /> Featured Project
                  </span>
                )}
              </div>

              {/* Description */}
              <p style={{ color: 'var(--text-main)', fontSize: '0.96rem', lineHeight: 1.6, marginBottom: '16px' }}>
                {project.description}
              </p>

              {/* Grid: Problem Statement & Role */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 250px), 1fr))',
                  gap: '16px',
                  marginBottom: '20px',
                  background: 'rgba(11, 15, 23, 0.6)',
                  padding: '16px',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid rgba(255, 255, 255, 0.05)',
                }}
              >
                <div>
                  <h4 style={{ fontSize: '0.8rem', textTransform: 'uppercase', color: 'var(--primary-cyan)', fontFamily: 'var(--font-mono)', marginBottom: '4px' }}>
                    Problem Statement
                  </h4>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.86rem', lineHeight: 1.5 }}>
                    {project.problemStatement}
                  </p>
                </div>
                <div>
                  <h4 style={{ fontSize: '0.8rem', textTransform: 'uppercase', color: 'var(--primary-emerald)', fontFamily: 'var(--font-mono)', marginBottom: '4px' }}>
                    My Role & Contribution
                  </h4>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.86rem', lineHeight: 1.5 }}>
                    {project.role}
                  </p>
                </div>
              </div>

              {/* Key Features */}
              <div style={{ marginBottom: '20px' }}>
                <h4 style={{ fontSize: '0.9rem', fontWeight: 700, marginBottom: '10px', color: 'var(--text-main)' }}>
                  Key Features & Highlights
                </h4>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))', gap: '8px' }}>
                  {project.keyFeatures.map((feature, fIdx) => (
                    <div key={fIdx} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                      <CheckCircle2 size={15} style={{ color: 'var(--primary-emerald)', flexShrink: 0, marginTop: '2px' }} />
                      <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem', lineHeight: 1.45 }}>
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Technologies Badges */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', paddingTop: '14px', borderTop: '1px solid var(--border-color)' }}>
                {project.technologies.map((tech, tIdx) => (
                  <span key={tIdx} className="badge badge-cyan" style={{ fontSize: '0.75rem' }}>
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
