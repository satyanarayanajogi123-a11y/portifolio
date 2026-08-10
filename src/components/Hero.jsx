import React from 'react';
import { ArrowRight, Download, Mail, Phone, MapPin, Code, Sparkles, CheckCircle2 } from 'lucide-react';

export default function Hero() {
  const handleScrollToProjects = (e) => {
    e.preventDefault();
    document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="section-padding" style={{ paddingTop: '120px', position: 'relative', overflow: 'hidden' }}>
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
            gap: '36px',
            alignItems: 'center',
          }}
        >
          {/* Left Column - Intro Content */}
          <div style={{ width: '100%' }}>
            <div
              className="badge"
              style={{
                marginBottom: '16px',
                padding: '6px 12px',
                fontSize: '0.8rem',
                gap: '6px',
                lineHeight: 1.4,
              }}
            >
              <Sparkles size={14} style={{ flexShrink: 0 }} />
              <span>Available for Entry-Level Software Engineer Roles</span>
            </div>

            <h1
              style={{
                fontSize: 'clamp(1.8rem, 6vw, 3.4rem)',
                fontWeight: 800,
                lineHeight: 1.18,
                letterSpacing: '-0.5px',
                marginBottom: '16px',
                wordBreak: 'break-word',
              }}
            >
              Hi, I'm <br />
              <span className="gradient-text">Jogi Veera Venkata Satyanarayana</span>
            </h1>

            <h2
              style={{
                fontSize: 'clamp(1.05rem, 3.5vw, 1.3rem)',
                fontWeight: 600,
                color: 'var(--primary-cyan)',
                fontFamily: 'var(--font-mono)',
                marginBottom: '16px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                flexWrap: 'wrap',
              }}
            >
              <Code size={20} style={{ flexShrink: 0 }} /> Java Full Stack Developer
            </h2>

            <p
              style={{
                fontSize: 'clamp(0.92rem, 2.5vw, 1.02rem)',
                color: 'var(--text-muted)',
                marginBottom: '28px',
                lineHeight: 1.65,
                maxWidth: '560px',
              }}
            >
              Passionate Entry-Level Software Engineering candidate with a strong foundation in Core Java, JDBC, Servlets, and Object-Oriented Programming, combined with hands-on expertise building modern web applications with React.js, HTML5, CSS3, and Oracle SQL.
            </p>

            {/* Quick Info Pills */}
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '8px',
                marginBottom: '32px',
                width: '100%',
              }}
            >
              <div className="badge badge-cyan" style={{ padding: '6px 10px' }}>
                <MapPin size={13} style={{ flexShrink: 0 }} /> Hyderabad, India
              </div>
              <a
                href="mailto:satyanarayanajogi123@gmail.com"
                className="badge"
                style={{ padding: '6px 10px', textDecoration: 'none', cursor: 'pointer', wordBreak: 'break-all' }}
              >
                <Mail size={13} style={{ flexShrink: 0 }} /> satyanarayanajogi123@gmail.com
              </a>
              <a
                href="tel:+919573508213"
                className="badge badge-blue"
                style={{ padding: '6px 10px', textDecoration: 'none', cursor: 'pointer' }}
              >
                <Phone size={13} style={{ flexShrink: 0 }} /> +91-9573508213
              </a>
            </div>

            {/* CTA Buttons */}
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '12px',
                width: '100%',
              }}
            >
              <a href="#projects" onClick={handleScrollToProjects} className="btn btn-primary" style={{ flex: '1 1 160px' }}>
                View Projects <ArrowRight size={16} />
              </a>

              <a
                href={`${import.meta.env.BASE_URL}Satyanarayana_ATS_resume.pdf`}
                download="Satyanarayana_ATS_resume.pdf"
                className="btn btn-secondary"
                style={{ flex: '1 1 160px' }}
              >
                <Download size={16} /> Download Resume
              </a>
            </div>
          </div>

          {/* Right Column - Developer Code Terminal Visual */}
          <div style={{ width: '100%' }}>
            <div className="code-window">
              <div className="code-header">
                <div className="code-dots">
                  <div className="code-dot red"></div>
                  <div className="code-dot yellow"></div>
                  <div className="code-dot green"></div>
                </div>
                <div className="code-title">DeveloperProfile.java</div>
                <div className="badge" style={{ fontSize: '0.68rem', padding: '2px 6px' }}>Java 17</div>
              </div>

              <div className="code-body">
                <div>
                  <span className="code-keyword">public class</span> <span className="code-class">DeveloperProfile</span> &#123;
                </div>
                <div style={{ paddingLeft: '12px' }}>
                  <span className="code-keyword">private String</span> name = <span className="code-string">"Jogi Veera Venkata Satyanarayana"</span>;
                </div>
                <div style={{ paddingLeft: '12px' }}>
                  <span className="code-keyword">private String</span> role = <span className="code-string">"Java Full Stack Developer"</span>;
                </div>
                <div style={{ paddingLeft: '12px' }}>
                  <span className="code-keyword">private String[]</span> coreSkills = &#123;
                </div>
                <div style={{ paddingLeft: '24px' }}>
                  <span className="code-string">"Java"</span>, <span className="code-string">"JDBC"</span>, <span className="code-string">"Servlets"</span>, <span className="code-string">"Oracle SQL"</span>, <span className="code-string">"React.js"</span>
                </div>
                <div style={{ paddingLeft: '12px' }}>&#125;;</div>
                <br />
                <div style={{ paddingLeft: '12px' }}>
                  <span className="code-anno">@Override</span>
                </div>
                <div style={{ paddingLeft: '12px' }}>
                  <span className="code-keyword">public</span> DeveloperStatus <span className="code-func">getCurrentStatus</span>() &#123;
                </div>
                <div style={{ paddingLeft: '24px' }}>
                  <span className="code-keyword">return new</span> DeveloperStatus(
                </div>
                <div style={{ paddingLeft: '36px' }}>
                  <span className="code-string">"Ready to contribute clean code & modern web solutions"</span>
                </div>
                <div style={{ paddingLeft: '24px' }}>);</div>
                <div style={{ paddingLeft: '12px' }}>&#125;</div>
                <div>&#125;</div>
              </div>

              {/* Status footer inside card */}
              <div
                style={{
                  background: 'rgba(16, 185, 129, 0.05)',
                  borderTop: '1px solid rgba(16, 185, 129, 0.15)',
                  padding: '10px 14px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '8px',
                  fontSize: '0.78rem',
                  color: 'var(--text-muted)',
                  flexWrap: 'wrap',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--primary-emerald)' }}>
                  <CheckCircle2 size={14} style={{ flexShrink: 0 }} /> Clean Code & MVC Architecture
                </div>
                <span className="mono-tag" style={{ fontSize: '0.72rem' }}>Build: SUCCESS</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
